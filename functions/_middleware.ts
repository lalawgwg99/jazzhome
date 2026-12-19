// 舊網址 jazzhome.pages.dev 永久轉址到正式網址 home365.taicalc.com
export async function onRequest(context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> {
  const url = new URL(context.request.url);
  if (url.hostname === "jazzhome.pages.dev") {
    url.hostname = "home365.taicalc.com";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
