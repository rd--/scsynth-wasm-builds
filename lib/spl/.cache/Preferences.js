/*  Requires: System  */

_declareMethodList_3(["System"], "Preferences", [[
  ["preference"],
  ["self", "path", "defaultValue"],
  "eyA6c2VsZiA6cGF0aCA6ZGVmYXVsdFZhbHVlIHwKCQlwYXRoLmlzRW1wdHkuaWYgewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+PnByZWZlcmVuY2U6IGVtcHR5IHBhdGgnKQoJCX0gewoJCQlzZWxmLnByZWZlcmVuY2VzLmF0UGF0aE9yTmlsKHBhdGgpLmlmTmlsIHsKCQkJCWRlZmF1bHRWYWx1ZQoJCQl9CgkJfQoJfQ==",
  function (_self, _path, _defaultValue) {
    return _if_3(_isEmpty_1(_path), function () {
      return _error_2(_self, "System>>preference: empty path");
    }, function () {
      return _ifNil_2(
        _atPathOrNil_2(_preferences_1(_self), _path),
        function () {
          return _defaultValue;
        },
      );
    });
  },
], [
  ["preferenceInPlace"],
  ["self", "path", "value"],
  "eyA6c2VsZiA6cGF0aCA6dmFsdWUgfAoJCWxldCByID0gc2VsZi5wcmVmZXJlbmNlczsKCQlsZXQgayA9IHBhdGguc2l6ZTsKCQkoayA9IDBMKS5pZiB7CgkJCXNlbGYuZXJyb3IoJ1N5c3RlbT4+cHJlZmVyZW5jZSE6IGVtcHR5IHBhdGgnKQoJCX0gewoJCQkxTC50b0RvKGsgLSAxTCkgeyA6aSB8CgkJCQlyIDo9IHIuYXRJZkFic2VudFB1dCEocGF0aFtpXSkgewoJCQkJCVJlY29yZCgpCgkJCQl9CgkJCX07CgkJCXIucHV0IShwYXRoW2tdLCB2YWx1ZSkKCQl9Cgl9",
  function (_self, _path, _value) {
    let _r = _preferences_1(_self);
    let _k = _size_1(_path);
    return _if_3(_equalsSign_2(_k, 0n), function () {
      return _error_2(_self, "System>>preference!: empty path");
    }, function () {
      _toDo_3(1n, _hyphenMinus_2(_k, 1n), function (_i) {
        return _r = _atIfAbsentPutInPlace_3(_r, _at_2(_path, _i), function () {
          return _Record_0();
        });
      });
      return _putInPlace_3(_r, _at_2(_path, _k), _value);
    });
  },
], [
  ["preferences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3ByZWZlcmVuY2VzJykgewoJCQlSZWNvcmQoKQoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "preferences", function () {
      return _Record_0();
    });
  },
]]);
