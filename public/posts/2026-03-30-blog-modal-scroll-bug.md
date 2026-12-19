# 一次“博客弹窗滚动失效”问题排查记录


## 问题情况

博客页面的文章详情使用弹窗展示，正文区域本身已经设置了 `overflow: auto`，但打开弹窗后滚动鼠标滚轮，实际滚动的是背景页面，弹窗内容反而不动。

具体表现有两个：

1. 背景页面还能继续上下滚动，说明“页面滚动锁定”没有完全生效；
2. 弹窗正文虽然有滚动条和可滚动高度，但滚轮事件没有落到这个容器上。

这类问题在页面接入平滑滚动库之后很常见，因为“视觉上是一个弹窗”，不代表滚动事件已经切换到了弹窗自己的滚动上下文。

## 原因分析

这个问题的关键不在于弹窗容器有没有 `overflow: auto`，而在于项目全局接入了 `Lenis` 来接管页面滚动。

- 页面级滚动由全局 `Lenis` 实例处理；
- 弹窗打开时，只对 `document.documentElement` 做了 `overflow: hidden`；
- 但 `Lenis` 仍然在监听 `wheel` / `touchmove` 事件，并继续把滚动输入转发给背景页面；
- 因此弹窗内容区虽然“能滚”，却拿不到原生滚动事件。

也就是说，这不是单纯的 CSS 滚动问题，而是“全局平滑滚动”和“局部原生滚动”之间的事件竞争。

## 第一层解决方案

针对“弹窗滚动失效”这个 bug，最小修复是把弹窗区域声明为 `Lenis` 不要接管的区域：

```html
<div class="posts-window-mask" data-lenis-prevent>
  ...
</div>
```

同时在弹窗内容容器上补充：

```css
.posts-window-content {
  overflow: auto;
  overscroll-behavior: contain;
}
```

这样做的效果是：

- 全局 `Lenis` 遇到弹窗区域时不再抢滚轮事件；
- 弹窗内容改为原生滚动；
- 当弹窗滚到顶部或底部时，滚动链不会再穿透回背景页面。

这一步就能解决“背景滚、弹窗不滚”的问题。

## 第二层优化：给弹窗保留阻尼效果

如果希望弹窗内容也保留和页面类似的阻尼手感，只靠 `data-lenis-prevent` 不够，因为它的作用只是“让全局 Lenis 放手”。

比较稳的做法是给弹窗内部单独挂一个局部 `Lenis` 实例：

- 全局 `Lenis` 继续负责页面滚动；
- 弹窗区域通过 `data-lenis-prevent` 脱离全局接管；
- 弹窗正文再用一个局部 `Lenis` 处理自己的滚动；
- 两套滚动互不干扰。

为了避免后续多个弹窗、抽屉、侧栏重复写同样的初始化和销毁逻辑，这里把能力抽成了两个公共模块：

- `src/composables/useScopedLenis.js`
- `src/utils/lenisPresets.js`

## 抽取后的使用方式

`useScopedLenis` 用来管理“局部滚动容器”的 `Lenis` 生命周期，典型用法如下：

```js
const wrapperRef = ref(null)
const contentRef = ref(null)

const { resize } = useScopedLenis({
  enabled: () => props.open,
  wrapperRef,
  contentRef,
  options: createLenisOptions("modal"),
})
```

其中：

- `enabled` 决定实例是否启用；
- `wrapperRef` 指向真正发生滚动的容器；
- `contentRef` 指向滚动内容本体；
- `resize()` 适合在异步内容加载完成后调用，重新计算滚动高度。

而 `createLenisOptions("modal")` 用来统一阻尼参数，后续如果页面、弹窗、抽屉需要不同滚动手感，只需要改 preset，不需要逐个组件手写。
