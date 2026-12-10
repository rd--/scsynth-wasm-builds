/*  Requires: BinaryLargeObject File  */

_declareTrait_2("@Url", "Url");
_declareMethodList_3(["@Url"], "Url", [[
  ["Url"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ1VybCcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "Url");
  }, ["self"]),
], [
  ["directory"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTmFtZS5wYXRoRGlyZWN0b3J5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathDirectory_1(_pathName_1(_self));
  }, ["self"]),
], [
  ["fileName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTmFtZS5zcGxpdE9uKCcvJykubGFzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(_splitOn_2(_pathName_1(_self), "/"));
  }, ["self"]),
], [
  ["fileNameWithoutExtensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maWxlTmFtZS5zcGxpdE9uKCcuJykuZmlyc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_splitOn_2(_fileName_1(_self), "."));
  }, ["self"]),
], [
  ["fragment"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGFzaDsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hash;
  }, ["self"]),
], [
  ["host"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaG9zdDsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.host;
  }, ["self"]),
], [
  ["hostName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaG9zdG5hbWU7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hostname;
  }, ["self"]),
], [
  ["href"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaHJlZjsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.href;
  }, ["self"]),
], [
  ["isUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["origin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub3JpZ2luOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.origin;
  }, ["self"]),
], [
  ["pathName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGF0aG5hbWU7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pathname;
  }, ["self"]),
], [
  ["port"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucG9ydDsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.port;
  }, ["self"]),
], [
  ["protocol"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucHJvdG9jb2w7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.protocol;
  }, ["self"]),
], [
  ["query"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VhcmNoOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.search;
  }, ["self"]),
]]);
_declareType_6(
  "URL",
  true,
  "Url",
  ["@Object", "@Store", "@Equal", "@Url"],
  [],
  null,
);
_declareMethodList_3(["URL"], "Url", [[
  ["Url"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["password"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGFzc3dvcmQ7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.password;
  }, ["self"]),
], [
  ["queryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VhcmNoUGFyYW1zOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.searchParams;
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1VybCglKScuZm9ybWF0KFtzZWxmLmhyZWYuc3RvcmVTdHJpbmddKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("Url(%)", [_storeString_1(_href_1(_self))]);
  }, ["self"]),
], [
  ["userName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudXNlcm5hbWU7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.username;
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Url", [[
  ["isUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Url", [[
  ["Url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVSTChfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new URL(_self);
  }, ["self"]),
], [
  ["Url"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVSTChfc2VsZiwgX2Jhc2UpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _base) {
    /* Primitive */
    return new URL(_self, _base);
  }, ["self", "base"]),
], [
  ["decodeUri"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gZGVjb2RlVVJJKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return decodeURI(_self);
  }, ["self"]),
], [
  ["decodeUriComponent"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gZGVjb2RlVVJJQ29tcG9uZW50KF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return decodeURIComponent(_self);
  }, ["self"]),
], [
  ["encodeUri"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gZW5jb2RlVVJJKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return encodeURI(_self);
  }, ["self"]),
], [
  ["encodeUriComponent"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gZW5jb2RlVVJJQ29tcG9uZW50KF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return encodeURIComponent(_self);
  }, ["self"]),
], [
  ["fileUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJVXJsKCdmaWxlOi8vJyArKyBzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Url_1(_plusSignPlusSign_2("file://", _self));
  }, ["self"]),
], [
  ["revokeObjectUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gVVJMLnJldm9rZU9iamVjdFVSTChfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return URL.revokeObjectURL(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["File", "BinaryLargeObject"], "Url", [[
  ["createObjectUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gVVJMLmNyZWF0ZU9iamVjdFVSTChfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return URL.createObjectURL(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["URL", "String"], "Url", [[
  ["fetch"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gZmV0Y2goX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return fetch(_self);
  }, ["self"]),
], [
  ["fetchBinaryLargeObject"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZXRjaFRoZW4oCgkJCWJpbmFyeUxhcmdlT2JqZWN0LzEKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fetchThen_2(_self, _binaryLargeObject_1);
  }, ["self"]),
], [
  ["fetchByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZXRjaFRoZW4oCgkJCWJ5dGVBcnJheS8xCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fetchThen_2(_self, _byteArray_1);
  }, ["self"]),
], [
  ["fetchJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZXRjaFRoZW4oCgkJCWpzb24vMQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fetchThen_2(_self, _json_1);
  }, ["self"]),
], [
  ["fetchMimeType"],
  ["self", "mimeType"],
  "eyA6c2VsZiA6bWltZVR5cGUgfAoJCXNlbGYuZmV0Y2hUaGVuIHsgOnJlc3BvbnNlIHwKCQkJcmVzcG9uc2UuYXNNaW1lVHlwZShtaW1lVHlwZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _mimeType) {
    /* Statements */
    return _fetchThen_2(
      _self,
      sl.annotateFunction(function (_response) {
        /* Statements */
        return _asMimeType_2(_response, _mimeType);
      }, ["response"]),
    );
  }, ["self", "mimeType"]),
], [
  ["fetchText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZXRjaFRoZW4oCgkJCXRleHQvMQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fetchThen_2(_self, _text_1);
  }, ["self"]),
], [
  ["fetchTextWithDefault"],
  ["self", "defaultText"],
  "eyA6c2VsZiA6ZGVmYXVsdFRleHQgfAoJCXNlbGYuZmV0Y2hUaGVuRWxzZSh0ZXh0LzEpIHsgOnVudXNlZCB8CgkJCWRlZmF1bHRUZXh0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _defaultText) {
    /* Statements */
    return _fetchThenElse_3(
      _self,
      _text_1,
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _defaultText;
      }, ["unused"]),
    );
  }, ["self", "defaultText"]),
], [
  ["fetchThen"],
  ["self", "onSuccess/1"],
  "eyA6c2VsZiA6b25TdWNjZXNzLzEgfAoJCXNlbGYuZmV0Y2hUaGVuRWxzZShvblN1Y2Nlc3MvMSkgeyA6ZXJyb3JDb2RlIHwKCQkJc2VsZi5lcnJvcignVXJsPj5mZXRjaFRoZW4nLCBbZXJyb3JDb2RlXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _onSuccess_1) {
    sl.splArityCheck(
      _onSuccess_1,
      1,
      "Function definition: _self, _onSuccess_1",
    ); /* Statements */
    return _fetchThenElse_3(
      _self,
      _onSuccess_1,
      sl.annotateFunction(function (_errorCode) {
        /* Statements */
        return _error_3(_self, "Url>>fetchThen", [_errorCode]);
      }, ["errorCode"]),
    );
  }, ["self", "onSuccess/1"]),
], [
  ["fetchThenElse"],
  ["self", "onSuccess/1", "onError"],
  "eyA6c2VsZiA6b25TdWNjZXNzLzEgOm9uRXJyb3IgfAoJCXNlbGYuZmV0Y2gudGhlbkVsc2UgeyA6cmVzcG9uc2UgfAoJCQlyZXNwb25zZS5vay5pZiB7CgkJCQlvblN1Y2Nlc3MocmVzcG9uc2UpCgkJCX0gewoJCQkJb25FcnJvci5jdWxsKHJlc3BvbnNlLm9rKQoJCQl9CgkJfSB7IDpyZWFzb24gfAoJCQlvbkVycm9yLmN1bGwocmVhc29uKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _onSuccess_1, _onError) {
    sl.splArityCheck(
      _onSuccess_1,
      1,
      "Function definition: _self, _onSuccess_1, _onError",
    ); /* Statements */
    return _thenElse_3(
      _fetch_1(_self),
      sl.annotateFunction(function (_response) {
        /* Statements */
        return _if_3(
          _ok_1(_response),
          sl.annotateFunction(function () {
            /* Statements */
            return _onSuccess_1(_response);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _cull_2(_onError, _ok_1(_response));
          }, []),
        );
      }, ["response"]),
      sl.annotateFunction(function (_reason) {
        /* Statements */
        return _cull_2(_onError, _reason);
      }, ["reason"]),
    );
  }, ["self", "onSuccess/1", "onError"]),
]]);
_declareMethodList_3(["URL"], "Url", [[
  ["cachedFetch"],
  ["self", "cacheName"],
  "eyA6c2VsZiA6Y2FjaGVOYW1lIHwKCQlzeXN0ZW0uY2FjaGVzLmF0SWZQcmVzZW50KGNhY2hlTmFtZSkgeyA6Y2FjaGUgfAoJCQljYWNoZS5hdElmQWJzZW50KHNlbGYpIHsKCQkJCS8qIFsnY2FjaGVkRmV0Y2g6IGFic2VudCcsIHNlbGYsIGNhY2hlTmFtZV0ucHJpbnRMaW5lOyAqLwoJCQkJc2VsZi5mZXRjaC50aGVuRWxzZSB7IDpyZXNwb25zZSB8CgkJCQkJY2FjaGUucHV0IShzZWxmLCByZXNwb25zZSkudGhlbiB7IDp1bnVzZWQgfAoJCQkJCQljYWNoZS51bmNoZWNrZWRNYXRjaChzZWxmKQoJCQkJCX0KCQkJCX0geyA6cmVhc29uIHwKCQkJCQlzZWxmLmVycm9yKCdjYWNoZWRGZXRjaCcsIFtyZWFzb25dKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _cacheName) {
    /* Statements */
    return _atIfPresent_3(
      _caches_1(_system),
      _cacheName,
      sl.annotateFunction(function (_cache) {
        /* Statements */
        return _atIfAbsent_3(
          _cache,
          _self,
          sl.annotateFunction(function () {
            /* Statements */
            return _thenElse_3(
              _fetch_1(_self),
              sl.annotateFunction(function (_response) {
                /* Statements */
                return _then_2(
                  _putInPlace_3(_cache, _self, _response),
                  sl.annotateFunction(function (_unused) {
                    /* Statements */
                    return _uncheckedMatch_2(_cache, _self);
                  }, ["unused"]),
                );
              }, ["response"]),
              sl.annotateFunction(function (_reason) {
                /* Statements */
                return _error_3(_self, "cachedFetch", [_reason]);
              }, ["reason"]),
            );
          }, []),
        );
      }, ["cache"]),
    );
  }, ["self", "cacheName"]),
], [
  ["cachedFetchMimeType"],
  ["self", "cacheName", "mimeType"],
  "eyA6c2VsZiA6Y2FjaGVOYW1lIDptaW1lVHlwZSB8CgkJc2VsZi5jYWNoZWRGZXRjaChjYWNoZU5hbWUpLnRoZW5FbHNlIHsgOnJlc3BvbnNlIHwKCQkJcmVzcG9uc2UuYXNNaW1lVHlwZShtaW1lVHlwZSkKCQl9IHsgOnJlYXNvbiB8CgkJCXNlbGYuZXJyb3IoJ1VybD4+Y2FjaGVkRmV0Y2hNaW1lVHlwZScsIFtyZWFzb25dKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _cacheName, _mimeType) {
    /* Statements */
    return _thenElse_3(
      _cachedFetch_2(_self, _cacheName),
      sl.annotateFunction(function (_response) {
        /* Statements */
        return _asMimeType_2(_response, _mimeType);
      }, ["response"]),
      sl.annotateFunction(function (_reason) {
        /* Statements */
        return _error_3(_self, "Url>>cachedFetchMimeType", [_reason]);
      }, ["reason"]),
    );
  }, ["self", "cacheName", "mimeType"]),
]]);
_declareMethodList_3(["String"], "Url", [[
  ["gitHubFileUrl"],
  ["userName", "projectName", "branch", "filePath"],
  "eyA6dXNlck5hbWUgOnByb2plY3ROYW1lIDpicmFuY2ggOmZpbGVQYXRoIHwKCQlVcmwoCgkJCSdodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vJS8lL3JlZnMvaGVhZHMvJS8lJy5mb3JtYXQoCgkJCQlbCgkJCQkJdXNlck5hbWUsCgkJCQkJcHJvamVjdE5hbWUsCgkJCQkJYnJhbmNoLAoJCQkJCWZpbGVQYXRoCgkJCQldCgkJCSkKCQkpCgl9",
  sl.annotateFunction(function (_userName, _projectName, _branch, _filePath) {
    /* Statements */
    return _Url_1(
      _format_2("https://raw.githubusercontent.com/%/%/refs/heads/%/%", [
        _userName,
        _projectName,
        _branch,
        _filePath,
      ]),
    );
  }, ["userName", "projectName", "branch", "filePath"]),
], [
  ["gitLabFileUrl"],
  ["userName", "projectName", "branch", "filePath"],
  "eyA6dXNlck5hbWUgOnByb2plY3ROYW1lIDpicmFuY2ggOmZpbGVQYXRoIHwKCQlVcmwoCgkJCSdodHRwczovL2dpdGxhYi5jb20vJS8lLy0vcmF3LyUvJScuZm9ybWF0KAoJCQkJWwoJCQkJCXVzZXJOYW1lLAoJCQkJCXByb2plY3ROYW1lLAoJCQkJCWJyYW5jaCwKCQkJCQlmaWxlUGF0aAoJCQkJXQoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_userName, _projectName, _branch, _filePath) {
    /* Statements */
    return _Url_1(
      _format_2("https://gitlab.com/%/%/-/raw/%/%", [
        _userName,
        _projectName,
        _branch,
        _filePath,
      ]),
    );
  }, ["userName", "projectName", "branch", "filePath"]),
]]);
