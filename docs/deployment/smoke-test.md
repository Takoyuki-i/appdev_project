PS C:\Users\L. L490\appdev_project> curl.exe -i https://dazzling-upliftment-production-e5ea9a7c.up.railway.app/health
HTTP/1.1 200 OK
Cache-Control: no-store, no-cache, must-revalidate, private
Content-Type: application/json; charset=utf-8
Date: Mon, 28 Dec 2026 05:22:21 GMT
etag: W/"f-VaSQ4oDUiZblZNAEkkN+sX+q3Sg"
expires: 0
pragma: no-cache
Server: railway-hikari
x-powered-by: Express
x-railway-request-id: NVTqbqzZQ1mwEbHtVjQ7vw
Content-Length: 15
x-hikari-trace: sin1.d1nj
x-railway-edge: sin1
Connection: keep-alive

{"status":"ok"}
PS C:\Users\L. L490\appdev_project> curl.exe -i https://dazzling-upliftment-production-e5ea9a7c.up.railway.app/dashboard
HTTP/1.1 302 Found
Cache-Control: no-store, no-cache, must-revalidate, private
Content-Type: text/plain; charset=utf-8
Date: Mon, 28 Dec 2026 05:22:56 GMT
expires: 0
location: /login
pragma: no-cache
Server: railway-hikari
vary: Accept
x-powered-by: Express
x-railway-request-id: UF1Jf0iMSnCFAvlKYqdHTg
Content-Length: 28
x-hikari-trace: sin1.hs0s
x-railway-edge: sin1
Connection: keep-alive

Found. Redirecting to /login
PS C:\Users\L. L490\appdev_project> 