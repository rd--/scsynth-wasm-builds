/*  Requires: BinaryLargeObject File  */

_declareTrait_2("@Url", "Url");
_declareMethodList_3(["@Url"], "Url", [[
  ["Url"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ1VybCcpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "Url");
  },
], [
  ["directory"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTmFtZS5wYXRoRGlyZWN0b3J5Cgl9",
  function (_self) {
    return _pathDirectory_1(_pathName_1(_self));
  },
], [
  ["fileName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTmFtZS5zcGxpdE9uKCcvJykubGFzdAoJfQ==",
  function (_self) {
    return _last_1(_splitOn_2(_pathName_1(_self), "/"));
  },
], [
  ["fileNameWithoutExtensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maWxlTmFtZS5zcGxpdE9uKCcuJykuZmlyc3QKCX0=",
  function (_self) {
    return _first_1(_splitOn_2(_fileName_1(_self), "."));
  },
], [
  ["fragment"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuaGFzaDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.hash;
  },
], [
  ["host"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuaG9zdDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.host;
  },
], [
  ["hostName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuaG9zdG5hbWU7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.hostname;
  },
], [
  ["href"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuaHJlZjsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.href;
  },
], [["isUrl"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["origin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEub3JpZ2luOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.origin;
  },
], [
  ["pathName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucGF0aG5hbWU7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.pathname;
  },
], [
  ["port"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucG9ydDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.port;
  },
], [
  ["protocol"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucHJvdG9jb2w7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.protocol;
  },
], [
  ["query"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuc2VhcmNoOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.search;
  },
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
  function (_self) {
    return _self;
  },
], [
  ["password"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucGFzc3dvcmQ7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.password;
  },
], [
  ["queryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gVXJsUXVlcnlQYXJhbWV0ZXJzICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuc2VhcmNoUGFyYW1zOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.searchParams;
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1VybCglKScuZm9ybWF0KFtzZWxmLmhyZWYuc3RvcmVTdHJpbmddKQoJfQ==",
  function (_self) {
    return _format_2("Url(%)", [_storeString_1(_href_1(_self))]);
  },
], [
  ["userName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFVybCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudXNlcm5hbWU7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.username;
  },
]]);
_declareMethodList_3(["@Object"], "Url", [[
  ["isUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
]]);
_declareMethodList_3(["String"], "Url", [[
  ["Url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gVXJsICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gbmV3IFVSTChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return new URL(p1);
  },
], [
  ["Url"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBVcmwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2Jhc2U7CgkJcmV0dXJuIG5ldyBVUkwocDEsIHAyKTsKCQk+Cgl9",
  function (_self, _base) {
    const p1 = _self;
    const p2 = _base;
    return new URL(p1, p2);
  },
], [
  ["decodeUri"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gZGVjb2RlVVJJKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return decodeURI(p1);
  },
], [
  ["decodeUriComponent"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gZGVjb2RlVVJJQ29tcG9uZW50KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return decodeURIComponent(p1);
  },
], [
  ["encodeUri"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gZW5jb2RlVVJJKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return encodeURI(p1);
  },
], [
  ["encodeUriComponent"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gZW5jb2RlVVJJQ29tcG9uZW50KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return encodeURIComponent(p1);
  },
], [
  ["fileUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJVXJsKCdmaWxlOi8vJyArKyBzZWxmKQoJfQ==",
  function (_self) {
    return _Url_1(_plusSignPlusSign_2("file://", _self));
  },
], [
  ["revokeObjectUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gTmlsICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlVUkwucmV2b2tlT2JqZWN0VVJMKHAxKTsKCQk+CgkJbmlsCgl9",
  function (_self) {
    const p1 = _self;
    URL.revokeObjectURL(p1);
    return null;
  },
]]);
_declareMethodList_3(["File", "BinaryLargeObject"], "Url", [[
  ["createObjectUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBVUkwuY3JlYXRlT2JqZWN0VVJMKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return URL.createObjectURL(p1);
  },
]]);
_declareMethodList_3(["URL", "String"], "Url", [[
  ["fetch"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIGZldGNoKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return fetch(p1);
  },
], [
  ["fetchBinaryLargeObject"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZXRjaFRoZW4oCgkJCWJpbmFyeUxhcmdlT2JqZWN0LzEKCQkpCgl9",
  function (_self) {
    return _fetchThen_2(_self, _binaryLargeObject_1);
  },
], [
  ["fetchByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZXRjaFRoZW4oCgkJCWJ5dGVBcnJheS8xCgkJKQoJfQ==",
  function (_self) {
    return _fetchThen_2(_self, _byteArray_1);
  },
], [
  ["fetchJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZXRjaFRoZW4oCgkJCWpzb24vMQoJCSkKCX0=",
  function (_self) {
    return _fetchThen_2(_self, _json_1);
  },
], [
  ["fetchMimeType"],
  ["self", "mimeType"],
  "eyA6c2VsZiA6bWltZVR5cGUgfAoJCXNlbGYuZmV0Y2hUaGVuIHsgOnJlc3BvbnNlIHwKCQkJcmVzcG9uc2UudG9NaW1lVHlwZShtaW1lVHlwZSkKCQl9Cgl9",
  function (_self, _mimeType) {
    return _fetchThen_2(_self, function (_response) {
      return _toMimeType_2(_response, _mimeType);
    });
  },
], [
  ["fetchText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZXRjaFRoZW4oCgkJCXRleHQvMQoJCSkKCX0=",
  function (_self) {
    return _fetchThen_2(_self, _text_1);
  },
], [
  ["fetchTextWithDefault"],
  ["self", "defaultText"],
  "eyA6c2VsZiA6ZGVmYXVsdFRleHQgfAoJCXNlbGYuZmV0Y2hUaGVuRWxzZSh0ZXh0LzEpIHsgOnVudXNlZCB8CgkJCWRlZmF1bHRUZXh0CgkJfQoJfQ==",
  function (_self, _defaultText) {
    return _fetchThenElse_3(_self, _text_1, function (_unused) {
      return _defaultText;
    });
  },
], [
  ["fetchThen"],
  ["self", "onSuccess/1"],
  "eyA6c2VsZiA6b25TdWNjZXNzLzEgfAoJCXNlbGYuZmV0Y2hUaGVuRWxzZShvblN1Y2Nlc3MvMSkgeyA6ZXJyb3JDb2RlIHwKCQkJc2VsZi5lcnJvcignVXJsPj5mZXRjaFRoZW4nLCBbZXJyb3JDb2RlXSkKCQl9Cgl9",
  function (_self, _onSuccess_1) {
    sl.splArityCheck(
      _onSuccess_1,
      1,
      "Function definition: _self, _onSuccess_1",
    );

    return _fetchThenElse_3(_self, _onSuccess_1, function (_errorCode) {
      return _error_3(_self, "Url>>fetchThen", [_errorCode]);
    });
  },
], [
  ["fetchThenElse"],
  ["self", "onSuccess/1", "onError/1"],
  "eyA6c2VsZiA6b25TdWNjZXNzLzEgOm9uRXJyb3IvMSB8CgkJc2VsZi5mZXRjaC50aGVuRWxzZSB7IDpyZXNwb25zZSB8CgkJCXJlc3BvbnNlLmlzT2theS5pZiB7CgkJCQlvblN1Y2Nlc3MocmVzcG9uc2UpCgkJCX0gewoJCQkJb25FcnJvcihyZXNwb25zZS5pc09rYXkpCgkJCX0KCQl9IHsgOnJlYXNvbiB8CgkJCW9uRXJyb3IocmVhc29uKQoJCX0KCX0=",
  function (_self, _onSuccess_1, _onError_1) {
    sl.splArityCheck(
      _onSuccess_1,
      1,
      "Function definition: _self, _onSuccess_1, _onError_1",
    );
    sl.splArityCheck(
      _onError_1,
      1,
      "Function definition: _self, _onSuccess_1, _onError_1",
    );

    return _thenElse_3(_fetch_1(_self), function (_response) {
      return _if_3(_isOkay_1(_response), function () {
        return _onSuccess_1(_response);
      }, function () {
        return _onError_1(_isOkay_1(_response));
      });
    }, function (_reason) {
      return _onError_1(_reason);
    });
  },
]]);
_declareMethodList_3(["URL"], "Url", [[
  ["cachedFetch"],
  ["self", "cacheName"],
  "eyA6c2VsZiA6Y2FjaGVOYW1lIHwKCQlzeXN0ZW0uY2FjaGVzLmF0SWZQcmVzZW50KGNhY2hlTmFtZSkgeyA6Y2FjaGUgfAoJCQljYWNoZS5hdElmQWJzZW50KHNlbGYpIHsKCQkJCS8qIFsnY2FjaGVkRmV0Y2g6IGFic2VudCcsIHNlbGYsIGNhY2hlTmFtZV0ucHJpbnRMaW5lOyAqLwoJCQkJc2VsZi5mZXRjaC50aGVuRWxzZSB7IDpyZXNwb25zZSB8CgkJCQkJY2FjaGUucHV0IShzZWxmLCByZXNwb25zZSkudGhlbiB7IDp1bnVzZWQgfAoJCQkJCQljYWNoZS51bmNoZWNrZWRNYXRjaChzZWxmKQoJCQkJCX0KCQkJCX0geyA6cmVhc29uIHwKCQkJCQlzZWxmLmVycm9yKCdjYWNoZWRGZXRjaCcsIFtyZWFzb25dKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _cacheName) {
    return _atIfPresent_3(_caches_1(_system), _cacheName, function (_cache) {
      return _atIfAbsent_3(_cache, _self, function () {
        return _thenElse_3(_fetch_1(_self), function (_response) {
          return _then_2(
            _putInPlace_3(_cache, _self, _response),
            function (_unused) {
              return _uncheckedMatch_2(_cache, _self);
            },
          );
        }, function (_reason) {
          return _error_3(_self, "cachedFetch", [_reason]);
        });
      });
    });
  },
], [
  ["cachedFetchMimeType"],
  ["self", "cacheName", "mimeType"],
  "eyA6c2VsZiA6Y2FjaGVOYW1lIDptaW1lVHlwZSB8CgkJc2VsZi5jYWNoZWRGZXRjaChjYWNoZU5hbWUpLnRoZW5FbHNlIHsgOnJlc3BvbnNlIHwKCQkJcmVzcG9uc2UudG9NaW1lVHlwZShtaW1lVHlwZSkKCQl9IHsgOnJlYXNvbiB8CgkJCXNlbGYuZXJyb3IoJ1VybD4+Y2FjaGVkRmV0Y2hNaW1lVHlwZScsIFtyZWFzb25dKQoJCX0KCX0=",
  function (_self, _cacheName, _mimeType) {
    return _thenElse_3(_cachedFetch_2(_self, _cacheName), function (_response) {
      return _toMimeType_2(_response, _mimeType);
    }, function (_reason) {
      return _error_3(_self, "Url>>cachedFetchMimeType", [_reason]);
    });
  },
]]);
_declareMethodList_3(["String"], "Url", [[
  ["gitHubFileUrl"],
  ["userName", "projectName", "branch", "filePath"],
  "eyA6dXNlck5hbWUgOnByb2plY3ROYW1lIDpicmFuY2ggOmZpbGVQYXRoIHwKCQlVcmwoCgkJCSdodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vJS8lL3JlZnMvaGVhZHMvJS8lJy5mb3JtYXQoCgkJCQlbCgkJCQkJdXNlck5hbWUsCgkJCQkJcHJvamVjdE5hbWUsCgkJCQkJYnJhbmNoLAoJCQkJCWZpbGVQYXRoCgkJCQldCgkJCSkKCQkpCgl9",
  function (_userName, _projectName, _branch, _filePath) {
    return _Url_1(
      _format_2("https://raw.githubusercontent.com/%/%/refs/heads/%/%", [
        _userName,
        _projectName,
        _branch,
        _filePath,
      ]),
    );
  },
], [
  ["gitLabFileUrl"],
  ["userName", "projectName", "branch", "filePath"],
  "eyA6dXNlck5hbWUgOnByb2plY3ROYW1lIDpicmFuY2ggOmZpbGVQYXRoIHwKCQlVcmwoCgkJCSdodHRwczovL2dpdGxhYi5jb20vJS8lLy0vcmF3LyUvJScuZm9ybWF0KAoJCQkJWwoJCQkJCXVzZXJOYW1lLAoJCQkJCXByb2plY3ROYW1lLAoJCQkJCWJyYW5jaCwKCQkJCQlmaWxlUGF0aAoJCQkJXQoJCQkpCgkJKQoJfQ==",
  function (_userName, _projectName, _branch, _filePath) {
    return _Url_1(
      _format_2("https://gitlab.com/%/%/-/raw/%/%", [
        _userName,
        _projectName,
        _branch,
        _filePath,
      ]),
    );
  },
]]);
