# nginx -t 通过了，首页为什么打不开？

## 安装脚本说成功了

给 `nginx-install` 测试 Docker 安装脚本的时候，我碰到过一次挺尴尬的情况。

终端里刚打印完“安装成功”，点开旁边的地址，浏览器却打不开首页。

看了一眼容器状态，`nginx` 还在运行。进容器执行 `nginx -t`，配置检查也通过了。再从宿主机发一次请求，拿到的是这么一行。

```text
curl: (56) Recv failure: Connection reset by peer
```

如果是首页文件没放对，怎么连个 404 都没收到？

## 多挂了一个空目录

我把当时的 Compose 配置缩了一下。找一个新的空目录，先准备一张能认出来的首页，再建一个空的 `conf.d`。

```bash
mkdir html conf.d
echo '<h1>Nginx 运行正常</h1>' > html/index.html
```

同级目录下的 `compose.yaml` 只保留下面这些内容。这里用本机的 `18080` 端口，方便和已经在用的站点分开。

```yaml
services:
  web:
    image: nginx:1.30
    ports:
      - "127.0.0.1:18080:80"
    volumes:
      - ./html:/usr/share/nginx/html:ro
      - ./conf.d:/etc/nginx/conf.d
```

当初把两个目录都挂出来，是想着以后改网页、改配置，直接在宿主机上编辑就行了。网页目录里已经写好了 `index.html`，配置暂时用默认的，所以 `conf.d` 就留空了。

恰好是“留空”这一步出了问题。

```bash
docker compose up -d
docker compose exec -T web nginx -t
docker compose exec -T web ls -A /etc/nginx/conf.d
curl --noproxy '*' -i http://127.0.0.1:18080/
```

这次用上面的配置复现，curl 报的是 `(52) Empty reply from server`。和上次的报错有点区别，不过两次都没收到 HTTP 状态行。

再往上翻一行，`ls` 什么也没列出来。我用同一个镜像单独起了一个不带挂载的临时容器。

```bash
docker run --rm nginx:1.30 ls -A /etc/nginx/conf.d
# default.conf
```

<!-- demo -->

## default.conf 去哪儿了？

镜像里原本就有一份 `default.conf`，默认站点监听哪个端口、到哪个目录找首页，都写在这份文件里。

我当时以为，宿主机的目录是空的，容器里自然会沿用镜像里的配置。实际做了[目录绑定挂载](https://docs.docker.com/engine/storage/bind-mounts/#bind-mounting-over-existing-data)以后，容器从这个路径看到的就是宿主机那个空目录。原文件还在镜像里，只是被遮住了。

那为什么 `nginx -t` 一直没报错？

主配置里有这么一行。

```nginx
include /etc/nginx/conf.d/*.conf;
```

这里用的是通配符，空目录里一份 `.conf` 都匹配不到。主配置依旧能通过检查，原来负责监听 80 端口的那个 `server` 却没有加载进来。宿主机上的端口映射还在，容器里已经没有站点接这个请求了，自然也走不到读取 `index.html` 那一步。

后来再碰到类似的问题，我会顺手把小写的 [`-t` 换成大写的 `-T`](https://nginx.org/en/docs/switches.html)。后者还会把这次检查读到的配置打印出来，可以直接找那份站点文件。

## 最后，脚本自己访问了一次首页

这个例子只需要换首页。我删掉了 `compose.yaml` 里挂载 `conf.d` 的那一行，保留 `html`，再让 Compose 按新配置重建容器。

```bash
docker compose up -d --force-recreate web
docker compose exec -T web nginx -T | grep -F 'conf.d/default.conf'
curl --noproxy '*' -i http://127.0.0.1:18080/
```

这次能看到 `default.conf` 了。请求返回 `200 OK`，正文里也有刚才写进去的“Nginx 运行正常”。

如果你已经在 `conf.d` 里放了自己的站点配置，就先检查那份配置有没有被加载。上面去掉挂载的做法只适用于这个空目录的例子。

修完以后，我还改了安装脚本最后几行。容器启动后，脚本会等一会儿，反复请求本机的首页。**状态码是 200，而且页面里能找到刚写进去的那句话**，才打印“安装成功”。

只看 200 也不太放心。万一浏览器里打开的是另一张欢迎页，这次安装恐怕又得算成功了。

在临时目录里跟着试了一遍的话，最后执行 `docker compose down` 就可以停掉这次的示例容器。
