/*  Requires: Url  */

_declareType_6("Location", true, "Location", ["@Object", "@Url"], [], null);
_declareMethodList_3(["Location"], "Location", [[
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydwcm90b2NvbCcsICdob3N0TmFtZScsICdwb3J0JywgJ3BhdGhOYW1lJywgJ3NlYXJjaCcsICdoYXNoJ10KCX0=",
  function (_self) {
    return ["protocol", "hostName", "port", "pathName", "search", "hash"];
  },
], [
  ["reload"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVsb2FkKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.reload();
  },
], [
  ["replace"],
  ["self", "url"],
  "eyA6c2VsZiA6dXJsIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5yZWxvYWQoX3VybCk7CgkJPgoJfQ==",
  function (_self, _url) {
    return _self.reload(_url);
  },
]]);
