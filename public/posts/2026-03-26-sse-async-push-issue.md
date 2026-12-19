# Spring Boot SSE 并发推送导致消息丢失问题分析与解决

## 问题背景

在实现基于 Spring Boot 和 Spring Event 的 Server-Sent Events (SSE) 服务时，遇到了一个经典的并发问题。

**复现路径：**

1. 终端 A：通过 `curl -N http://127.0.0.1:8080/api/test/sse/subscribe?userId=1` 建立连接。
   - 结果：成功收到连接建立的首条 `connected` 事件消息。
2. 终端 B：通过 `curl -X POST` 调用消息发送接口，向指定用户推送消息。
   - 结果：接口返回成功（HTTP 200），后端日志打印“已向用户推送测试SSE消息”。
3. 终端 A：**未能收到第二条推送的消息**，控制台没有任何新的输出。

## 问题分析

通过观察线程日志，发现了问题的核心所在：

```text
[nio-8080-exec-1] TestController         : 用户1建立SSE订阅 
[nio-8080-exec-2] TestController         : 向用户1发送测试SSE消息 
[nio-8080-exec-2] TestSseMessageListener : 已向用户1推送测试SSE消息 
```

### 1. Spring Event 的同步机制

默认情况下，Spring 的 `@EventListener` 是**同步**执行的。这意味着当 `exec-2` 线程处理 HTTP POST 请求并调用 `applicationEventPublisher.publishEvent()` 时，监听器逻辑会直接在 `exec-2` 线程中同步执行。

### 2. SseEmitter 的跨线程写入限制

在 Tomcat 等 Servlet 容器中，`SseEmitter` 内部持有了底层 HTTP 响应的输出流。
当我们在 `exec-2` 线程中，尝试调用属于 `exec-1` 线程持有的 `SseEmitter.send()` 方法时：

- 由于底层 Servlet Response 流的并发安全限制或缓冲区机制，跨请求线程直接写入响应流可能会导致数据被缓存在内存中，无法立即 flush 到客户端。
- 在某些容器配置下，这种跨线程的同步调用甚至会被静默拦截或导致不可预期的阻塞。

### 3. 为什么首条 `connected` 消息能成功？

首条 `connected` 消息是在订阅接口的调用线程（`exec-1`）内部，在返回 `SseEmitter` 对象之前直接发送的。此时不涉及跨线程操作，也没有进入异步挂起状态，因此可以正常 flush 输出。

## 解决方案

核心思路是：**解耦 HTTP 请求处理线程与 SSE 消息推送线程。** 将消息推送逻辑放入单独的异步线程池中执行，避免阻塞原有的 Tomcat 线程，并正确触发 SseEmitter 的内部异步写入机制。

### 解决方式：引入 `@Async` 异步事件监听

1. **开启异步支持**
   在启动类或配置类上添加 `@EnableAsync` 注解。

   ```java
   @EnableAsync
   @SpringBootApplication
   public class Application {
       public static void main(String[] args) {
           SpringApplication.run(Application.class, args);
       }
   }
   ```
2. **将事件监听器声明为异步**
   在处理 SSE 推送的 `@EventListener` 方法上添加 `@Async` 注解。

   ```java
   @Slf4j
   @Component
   public class SseMessageListener {

       private final SsePushService ssePushService;

       // 使用 @Async 将推送逻辑放入独立线程池执行
       @Async
       @EventListener
       public void handleMessageEvent(SseMessageEvent event) {
           ssePushService.sendToUser(event.getMessage());
           log.info("异步推送完成");
       }
   }
   ```
