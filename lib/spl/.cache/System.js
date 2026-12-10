_declareType_6(
  "System",
  true,
  "System",
  ["@Object", "@Cache", "@RandomNumberGenerator"],
  [],
  null,
);
_declareMethodList_3(["System"], "System", [[
  ["absoluteTime"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBEYXRlLm5vdygpIC8gMTAwMC4wOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Date.now() / 1000.0;
  }, ["unused"]),
], [
  ["absoluteTimeInMilliseconds"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBEYXRlLm5vdygpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Date.now();
  }, ["unused"]),
], [
  ["byteOrdering"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xpdHRsZUVuZGlhbi5pZiB7CgkJCS0xTAoJCX0gewoJCQkxTAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isLittleEndian_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
  }, ["self"]),
], [
  ["cache"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2FjaGU7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cache;
  }, ["self"]),
], [
  ["caches"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2luZG93LmNhY2hlczsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.window.caches;
  }, ["self"]),
], [
  ["consoleClear"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnNvbGUuY2xlYXI7CgkJcmV0dXJuIG51bGw7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    console.clear;
    return null;
  }, ["unused"]),
], [
  ["consoleError"],
  ["unused", "message"],
  "eyA6dW51c2VkIDptZXNzYWdlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnNvbGUuZXJyb3IoX21lc3NhZ2UpOwoJCXJldHVybiBudWxsOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _message) {
    /* Primitive */
    console.error(_message);
    return null;
  }, ["unused", "message"]),
], [
  ["consoleNotification"],
  ["unused", "message"],
  "eyA6dW51c2VkIDptZXNzYWdlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnNvbGUubG9nKF9tZXNzYWdlKTsKCQlyZXR1cm4gbnVsbDsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _message) {
    /* Primitive */
    console.log(_message);
    return null;
  }, ["unused", "message"]),
], [
  ["consoleWarning"],
  ["unused", "message"],
  "eyA6dW51c2VkIDptZXNzYWdlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnNvbGUud2FybihfbWVzc2FnZSk7CgkJcmV0dXJuIG51bGw7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused, _message) {
    /* Primitive */
    console.warn(_message);
    return null;
  }, ["unused", "message"]),
], [
  ["evaluate"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5ldmFsdWF0ZU5vdGlmeWluZyhhU3RyaW5nKSB7IDplcnIgfAoJCQlzZWxmLmNvbnNvbGVFcnJvcihlcnIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _evaluateNotifying_3(
      _self,
      _aString,
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _consoleError_2(_self, _err);
      }, ["err"]),
    );
  }, ["self", "aString"]),
], [
  ["evaluateNotifying"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCXsKCQkJc2VsZi5ldmFsdWF0ZU9yU2lnbmFsRXJyb3IoYVN0cmluZykKCQl9LmlmRXJyb3IgeyA6ZXJyIHwKCQkJYUZ1bmN0aW9uKGVycikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    ); /* Statements */
    return _ifError_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _evaluateOrSignalError_2(_self, _aString);
      }, []),
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _aFunction_1(_err);
      }, ["err"]),
    );
  }, ["self", "aString", "aFunction/1"]),
], [
  ["evaluateOrSignalError"],
  ["unused", "aString"],
  "eyA6dW51c2VkIDphU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5ldmFsdWF0ZUZvclNpZ25hbGxpbmcoJypJbnRlcmFjdGl2ZSonLCBfYVN0cmluZyk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused, _aString) {
    /* Primitive */
    return sl.evaluateForSignalling("*Interactive*", _aString);
  }, ["unused", "aString"]),
], [
  ["floatEpsilon"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBOdW1iZXIuRVBTSUxPTjsKCQk+Cgl9",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.EPSILON;
  }, ["unused"]),
], [
  ["floatMax"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBOdW1iZXIuTUFYX1ZBTFVFOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.MAX_VALUE;
  }, ["unused"]),
], [
  ["floatMin"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBOdW1iZXIuTUlOX1ZBTFVFOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.MIN_VALUE;
  }, ["unused"]),
], [
  ["homeDirectory"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbnZpcm9ubWVudFZhcmlhYmxlKCdIT01FJykuaWZOaWwgewoJCQlzZWxmLmVycm9yKCdob21lRGlyZWN0b3J5OiBub3Qgc2V0JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_2(
      _environmentVariable_2(_self, "HOME"),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "homeDirectory: not set");
      }, []),
    );
  }, ["self"]),
], [
  ["hostNextRandomFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTWF0aC5yYW5kb20oKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.random();
  }, ["self"]),
], [
  ["isBigEndian"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkxLjAudW5zaWduZWQzMkJpdFdvcmRMaXN0WzFdID0gMTZiM0ZGMDAwMDAKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _equalsSign_2(_at_2(_unsigned32BitWordList_1(1.0), 1n), 1072693248n);
  }, ["unused"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isLittleEndian"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JpZ0VuZGlhbi5ub3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isBigEndian_1(_self));
  }, ["self"]),
], [
  ["loadFile"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToKCQlldmFsdWF0ZUZpbGUoX2ZpbGVOYW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _fileName) {
    /* Primitive */
    evaluateFile(_fileName);
  }, ["unused", "fileName"]),
], [
  ["loadUrl"],
  ["unused", "url"],
  "eyA6dW51c2VkIDp1cmwgfAoJCTxwcmltaXRpdmU6CgkJZXZhbHVhdGVVcmwoX3VybCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused, _url) {
    /* Primitive */
    evaluateUrl(_url);
  }, ["unused", "url"]),
], [
  ["localStorage"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2luZG93LmxvY2FsU3RvcmFnZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.window.localStorage;
  }, ["self"]),
], [
  ["localTimeZoneOffsetInMinutes"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IGFEYXRlID0gbmV3IERhdGUoMCk7CgkJcmV0dXJuIGFEYXRlLmdldFRpbWV6b25lT2Zmc2V0KCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    const aDate = new Date(0);
    return aDate.getTimezoneOffset();
  }, ["unused"]),
], [
  ["methodDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubWV0aG9kRGljdGlvbmFyeTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.methodDictionary;
  }, ["self"]),
], [
  ["nextRandomFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5kb21OdW1iZXJHZW5lcmF0b3IubmV4dAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _next_1(_randomNumberGenerator_1(_self));
  }, ["self"]),
], [
  ["packageDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGFja2FnZURpY3Rpb25hcnk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.packageDictionary;
  }, ["self"]),
], [
  ["preference"],
  ["self", "path", "defaultValue"],
  "eyA6c2VsZiA6cGF0aCA6ZGVmYXVsdFZhbHVlIHwKCQlzZWxmLnByZWZlcmVuY2VzUmVhZFBhdGgocGF0aC5zcGxpdE9uKCcvJyksIGRlZmF1bHRWYWx1ZSkKCX0=",
  sl.annotateFunction(function (_self, _path, _defaultValue) {
    /* Statements */
    return _preferencesReadPath_3(_self, _splitOn_2(_path, "/"), _defaultValue);
  }, ["self", "path", "defaultValue"]),
], [
  ["preferences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3ByZWZlcmVuY2VzJykgewoJCQlSZWNvcmQoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "preferences",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_0();
      }, []),
    );
  }, ["self"]),
], [
  ["preferencesRead"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5wcmVmZXJlbmNlc1JlYWQoX3ByZWZlcmVuY2VzXzEoX3NlbGYpLCBfa2V5KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return sl.preferencesRead(_preferences_1(_self), _key);
  }, ["self", "key"]),
], [
  ["preferencesReadPath"],
  ["self", "path", "defaultValue"],
  "eyA6c2VsZiA6cGF0aCA6ZGVmYXVsdFZhbHVlIHwKCQlwYXRoLmlzRW1wdHkuaWYgewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+PnByZWZlcmVuY2VzUmVhZFBhdGg6IGVtcHR5IHBhdGgnKQoJCX0gewoJCQlsZXQgaXRlbSA9IHNlbGYucHJlZmVyZW5jZXNSZWFkKHBhdGhbMV0pOwoJCQlsZXQgaW5kZXggPSAyTDsKCQkJewoJCQkJaXRlbS5pc05vdE5pbCAmIHsKCQkJCQlpbmRleCA8PSBwYXRoLnNpemUKCQkJCX0KCQkJfS53aGlsZVRydWUgewoJCQkJaXRlbSA6PSBpdGVtLmF0SWZBYnNlbnQocGF0aFtpbmRleF0pIHsgbmlsIH07CgkJCQlpbmRleCA6PSBpbmRleCArIDFMCgkJCX07CgkJCWl0ZW0uaWZOaWwgewoJCQkJZGVmYXVsdFZhbHVlCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _path, _defaultValue) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_path),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "System>>preferencesReadPath: empty path");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _item = _preferencesRead_2(_self, _at_2(_path, 1n));
        let _index = 2n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _isNotNil_1(_item),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_index, _size_1(_path));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _item = _atIfAbsent_3(
              _item,
              _at_2(_path, _index),
              sl.annotateFunction(function () {
                /* Statements */
                return null;
              }, []),
            );
            return _index = _plusSign_2(_index, 1n);
          }, []),
        );
        return _ifNil_2(
          _item,
          sl.annotateFunction(function () {
            /* Statements */
            return _defaultValue;
          }, []),
        );
      }, []),
    );
  }, ["self", "path", "defaultValue"]),
], [
  ["printLine", "postLine"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jb25zb2xlTm90aWZpY2F0aW9uKGFTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _consoleNotification_2(_self, _aString);
  }, ["self", "aString"]),
], [
  ["pseudoSlotNameList"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlbCgkJCSdjYWNoZScsCgkJCSdtZXRob2REaWN0aW9uYXJ5JywKCQkJJ3RyYWl0RGljdGlvbmFyeScsCgkJCSd0eXBlRGljdGlvbmFyeScsCgkJCSdwYWNrYWdlRGljdGlvbmFyeScsCgkJCSd3aW5kb3cnLAoJCQknbGlicmFyeScsIC8qIFBhY2thZ2UgKi8KCQkJJ3RyYW5zY3JpcHQnIC8qIFBhY2thZ2UgKi8KCQldCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return [
      "cache",
      "methodDictionary",
      "traitDictionary",
      "typeDictionary",
      "packageDictionary",
      "window",
      "library",
      "transcript",
    ];
  }, ["unused"]),
], [
  ["randomByteArray"],
  ["unused", "anInteger"],
  "eyA6dW51c2VkIDphbkludGVnZXIgfAoJCTxwcmltaXRpdmU6CgkJbGV0IGJ5dGVzID0gbmV3IFVpbnQ4QXJyYXkoc2wudG9GbG9hdChfYW5JbnRlZ2VyKSk7CgkJY3J5cHRvLmdldFJhbmRvbVZhbHVlcyhieXRlcyk7CgkJcmV0dXJuIGJ5dGVzOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _anInteger) {
    /* Primitive */
    let bytes = new Uint8Array(sl.toFloat(_anInteger));
    crypto.getRandomValues(bytes);
    return bytes;
  }, ["unused", "anInteger"]),
], [
  ["randomNumberGenerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3JhbmRvbU51bWJlckdlbmVyYXRvcicpIHsKCQkJU2ZjMzIoCgkJCQlzZWxmLmFic29sdXRlVGltZS5yb3VuZAoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "randomNumberGenerator",
      sl.annotateFunction(function () {
        /* Statements */
        return _Sfc32_1(_round_1(_absoluteTime_1(_self)));
      }, []),
    );
  }, ["self"]),
], [
  ["seedRandom"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJc2VsZi5yYW5kb21OdW1iZXJHZW5lcmF0b3IuaW5pdGlhbGl6ZSEoc2VlZCkKCX0=",
  sl.annotateFunction(function (_self, _seed) {
    /* Statements */
    return _initializeInPlace_2(_randomNumberGenerator_1(_self), _seed);
  }, ["self", "seed"]),
], [
  ["sessionStorage"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53aW5kb3cuc2Vzc2lvblN0b3JhZ2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sessionStorage_1(_window_1(_self));
  }, ["self"]),
], [
  ["sessionTime"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBwZXJmb3JtYW5jZS5ub3coKSAvIDEwMDAuMDsKCQk+Cgl9",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return performance.now() / 1000.0;
  }, ["unused"]),
], [
  ["sessionTimeInMilliseconds"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBwZXJmb3JtYW5jZS5ub3coKTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return performance.now();
  }, ["unused"]),
], [
  ["smallIntegerMax"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBOdW1iZXIuTUFYX1NBRkVfSU5URUdFUjsKCQk+Cgl9",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.MAX_SAFE_INTEGER;
  }, ["unused"]),
], [
  ["smallIntegerMin"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBOdW1iZXIuTUlOX1NBRkVfSU5URUdFUjsKCQk+Cgl9",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.MIN_SAFE_INTEGER;
  }, ["unused"]),
], [
  ["splDirectory"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbnZpcm9ubWVudFZhcmlhYmxlKCdTUExfRElSJykuaWZOaWwgewoJCQlzZWxmLmVycm9yKCdzcGxEaXJlY3Rvcnk6IG5vdCBzZXQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_2(
      _environmentVariable_2(_self, "SPL_DIR"),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "splDirectory: not set");
      }, []),
    );
  }, ["self"]),
], [
  ["splFileName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJJyUvJScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnNwbERpcmVjdG9yeSwKCQkJCWFTdHJpbmcKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _format_2("%/%", [_splDirectory_1(_self), _aString]);
  }, ["self", "aString"]),
], [
  ["splOperatorCharacters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NwbE9wZXJhdG9yQ2hhcmFjdGVycycpIHsKCQkJJyYqXkAkPSE+LTwjJSs/XFwvfnwnLmNoYXJhY3RlcnMKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "splOperatorCharacters",
      sl.annotateFunction(function () {
        /* Statements */
        return _characters_1("&*^@$=!>-<#%+?\\/~|");
      }, []),
    );
  }, ["self"]),
], [
  ["splOperatorNameTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRhYmxlID0gc2VsZi5zcGxQdW5jdHVhdGlvbkNoYXJhY3Rlck5hbWVUYWJsZTsKCQlzZWxmLmNhY2hlZCgnc3BsT3BlcmF0b3JOYW1lVGFibGUnKSB7CgkJCVsKCQkJCScmICogXiBAICQgPSAhID4gLSA8ICMgJSArID8gXFwgLyB+IHwnCgkJCQknJiYgQCogQD4gPT0gIV4gIT4gISsgIX4gPj0gPj4gPn4gLT4gLSA8PSA8ISA8LSA8PCA8fiArKyBcXFxcIC8vICE9ICE9PSB8fCcKCQkJCSc+Pj4gPD0+ICsrKycKCQkJXS5jb2xsZWN0KHdvcmRzLzEpLisrLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoIC0+IGVhY2guc3BsT3BlcmF0b3JUb2tlbk5hbWUodGFibGUpCgkJCX0uUmVjb3JkCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _table = _splPunctuationCharacterNameTable_1(_self);
    return _cached_3(
      _self,
      "splOperatorNameTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1(
          _collect_2(
            _plusSignPlusSign_1(
              _collect_2([
                "& * ^ @ $ = ! > - < # % + ? \\ / ~ |",
                "&& @* @> == !^ !> !+ !~ >= >> >~ -> - <= <! <- << <~ ++ \\\\ // != !== ||",
                ">>> <=> +++",
              ], _words_1),
            ),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _hyphenMinusGreaterThanSign_2(
                _each,
                _splOperatorTokenName_2(_each, _table),
              );
            }, ["each"]),
          ),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["splOperatorSymbolTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NwbE9wZXJhdG9yU3ltYm9sVGFibGUnKSB7CgkJCSgKCQkJCWRpdmlkZTogJy8nLAoJCQkJZXF1YWw6ICc9JywKCQkJCWdyZWF0ZXI6ICc+JywKCQkJCWdyZWF0ZXJFcXVhbDogJz49JywKCQkJCWlkZW50aWNhbDogJz09JywKCQkJCWxlc3M6ICc8JywKCQkJCWxlc3NFcXVhbDogJzw9JywKCQkJCW1vZDogJyUnLAoJCQkJbmVnYXRlOiAnLScsCgkJCQlub25pZGVudGljYWw6ICchPScsCgkJCQlwbHVzOiAnKycsCgkJCQlwb3dlcjogJ14nLAoJCQkJcXVvdGllbnQ6ICcvLycsCgkJCQlyZW1haW5kZXI6ICdcXFxcJywKCQkJCXNpbWlsYXI6ICd+JywKCQkJCXN1YnRyYWN0OiAnLScsCgkJCQl0aW1lczogJyonLAoJCQkJdW5lcXVhbDogJyE9JwoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "splOperatorSymbolTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([
          ["divide", "/"],
          ["equal", "="],
          ["greater", ">"],
          ["greaterEqual", ">="],
          ["identical", "=="],
          ["less", "<"],
          ["lessEqual", "<="],
          ["mod", "%"],
          ["negate", "-"],
          ["nonidentical", "!="],
          ["plus", "+"],
          ["power", "^"],
          ["quotient", "//"],
          ["remainder", "\\\\"],
          ["similar", "~"],
          ["subtract", "-"],
          ["times", "*"],
          ["unequal", "!="],
        ]);
      }, []),
    );
  }, ["self"]),
], [
  ["splPunctuationCharacterNameTable"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5zcGxQdW5jdHVhdGlvbkNoYXJhY3Rlck5hbWVUYWJsZTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return sl.splPunctuationCharacterNameTable;
  }, ["unused"]),
], [
  ["splPunctuationCharacters"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5zcGxQdW5jdHVhdGlvbkNoYXJhY3RlcnMuc3BsaXQoJycpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return sl.splPunctuationCharacters.split("");
  }, ["unused"]),
], [
  ["splUrl"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJVXJsKCdodHRwczovL3JvaGFuZHJhcGUubmV0L3N3L3NwbC8nICsrIGFTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _Url_1(
      _plusSignPlusSign_2("https://rohandrape.net/sw/spl/", _aString),
    );
  }, ["self", "aString"]),
], [
  ["timing"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCWxldCBiZWdpblRpbWUgPSBzZWxmLnNlc3Npb25UaW1lOwoJCWxldCBhbnN3ZXIgPSBhRnVuY3Rpb24oKTsKCQlsZXQgZW5kVGltZSA9IHNlbGYuc2Vzc2lvblRpbWU7CgkJW2VuZFRpbWUgLSBiZWdpblRpbWUsIGFuc3dlcl0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    let _beginTime = _sessionTime_1(_self);
    let _answer = _aFunction_0();
    let _endTime = _sessionTime_1(_self);
    return [_hyphenMinus_2(_endTime, _beginTime), _answer];
  }, ["self", "aFunction/0"]),
], [
  ["traitDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHJhaXREaWN0aW9uYXJ5OwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.traitDictionary;
  }, ["self"]),
], [
  ["typeDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZURpY3Rpb25hcnk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.typeDictionary;
  }, ["self"]),
], [
  ["uniqueIdentifier"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuY2FjaGVkKCd1bmlxdWVJZGVudGlmaWVyJykgewoJCQkxTAoJCX07CgkJc2VsZi5jYWNoZVsndW5pcXVlSWRlbnRpZmllciddIDo9IGFuc3dlciArIDFMOwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _cached_3(
      _self,
      "uniqueIdentifier",
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    _putInPlace_3(
      _cache_1(_self),
      "uniqueIdentifier",
      _plusSign_2(_answer, 1n),
    );
    return _answer;
  }, ["self"]),
], [
  ["uniqueIdentifier"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNhY2hlWyd1bmlxdWVJZGVudGlmaWVyJ10gOj0gYW5JbnRlZ2VyCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _putInPlace_3(_cache_1(_self), "uniqueIdentifier", _anInteger);
  }, ["self", "anInteger"]),
], [
  ["window"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2luZG93OwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.window;
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "System", [[
  ["once"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlsZXQgY2FjaGUgPSBzeXN0ZW0uY2FjaGVkKCdvbmNlQ2FjaGUnKSB7CgkJCVdlYWtNYXAoKQoJCX07CgkJY2FjaGUuYXRJZkFic2VudFB1dCEoc2VsZi8wKSB7CgkJCXNlbGYoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    let _cache = _cached_3(
      _system,
      "onceCache",
      sl.annotateFunction(function () {
        /* Statements */
        return _WeakMap_0();
      }, []),
    );
    return _atIfAbsentPutInPlace_3(
      _cache,
      _self_0,
      sl.annotateFunction(function () {
        /* Statements */
        return _self_0();
      }, []),
    );
  }, ["self/0"]),
], [
  ["once"],
  ["self/0", "where", "key"],
  "eyA6c2VsZi8wIDp3aGVyZSA6a2V5IHwKCQl3aGVyZS5jYWNoZWQoa2V5LCBzZWxmLzApCgl9",
  sl.annotateFunction(function (_self_0, _where, _key) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _where, _key",
    ); /* Statements */
    return _cached_3(_where, _key, _self_0);
  }, ["self/0", "where", "key"]),
]]);
_declareMethodList_3(["Function"], "System", [[
  ["repeatedTiming"],
  ["self/0", "interval"],
  "eyA6c2VsZi8wIDppbnRlcnZhbCB8CgkJbGV0IHRpbWVMaXN0ID0gW107CgkJbGV0IGN1cnJlbnRUaW1lID0gc3lzdGVtLnNlc3Npb25UaW1lOwoJCWxldCBlbmRUaW1lID0gY3VycmVudFRpbWUgKyBpbnRlcnZhbDsKCQlsZXQgYW5zd2VyID0gc2VsZigpOwoJCXsKCQkJbGV0IHByZXZpb3VzVGltZSA9IGN1cnJlbnRUaW1lOwoJCQljdXJyZW50VGltZSA6PSBzeXN0ZW0uc2Vzc2lvblRpbWU7CgkJCXRpbWVMaXN0LmFkZCEoY3VycmVudFRpbWUgLSBwcmV2aW91c1RpbWUpOwoJCQljdXJyZW50VGltZSA8IGVuZFRpbWUKCQl9LndoaWxlVHJ1ZSB7CgkJCXNlbGYoKQoJCX07CgkJWwoJCQl0aW1lTGlzdC50cmltbWVkTWVhbihbMC4yNSAwLjI1XSksCgkJCWFuc3dlcgoJCV0KCX0=",
  sl.annotateFunction(function (_self_0, _interval) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _interval",
    ); /* Statements */
    let _timeList = [];
    let _currentTime = _sessionTime_1(_system);
    let _endTime = _plusSign_2(_currentTime, _interval);
    let _answer = _self_0();
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _previousTime = _currentTime;
        _currentTime = _sessionTime_1(_system);
        _addInPlace_2(_timeList, _hyphenMinus_2(_currentTime, _previousTime));
        return _lessThanSign_2(_currentTime, _endTime);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self_0();
      }, []),
    );
    return [_trimmedMean_2(_timeList, [0.25, 0.25]), _answer];
  }, ["self/0", "interval"]),
], [
  ["timing"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlzeXN0ZW0udGltaW5nKHNlbGYvMCkKCX0=",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    return _timing_2(_system, _self_0);
  }, ["self/0"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger", "String"], "System", [[
  ["seedRandom"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNlZWRSYW5kb20oc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seedRandom_2(_system, _self);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "System", [[
  ["isSplOperatorCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaXNTcGxPcGVyYXRvckNoYXJhY3Rlcihfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplOperatorCharacter(_self);
  }, ["self"]),
], [
  ["isSplOperatorToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaXNTcGxPcGVyYXRvclRva2VuKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplOperatorToken(_self);
  }, ["self"]),
], [
  ["isSplPunctuationCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaXNTcGxQdW5jdHVhdGlvbkNoYXJhY3Rlcihfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplPunctuationCharacter(_self);
  }, ["self"]),
], [
  ["isSplPunctuationToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaXNTcGxQdW5jdHVhdGlvblRva2VuKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplPunctuationToken(_self);
  }, ["self"]),
], [
  ["isSplSyntaxCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaXNTcGxTeW50YXhDaGFyYWN0ZXIoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplSyntaxCharacter(_self);
  }, ["self"]),
], [
  ["isSplSyntaxToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaXNTcGxTeW50YXhUb2tlbihfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplSyntaxToken(_self);
  }, ["self"]),
], [
  ["splCondenseProgramText"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGRlbGV0ZUFmdGVyID0gUmVndWxhckV4cHJlc3Npb24oCgkJCScoW1xcW1xcKF0pXFxzKycsCgkJCSdnJwoJCSk7CgkJbGV0IGRlbGV0ZUJlZm9yZSA9IFJlZ3VsYXJFeHByZXNzaW9uKAoJCQknXFxzKyhbXFxdXFwpXFwuXSknLAoJCQknZycKCQkpOwoJCWxldCBhID0gc2VsZi5ub3JtYWxpemVXaGl0ZXNwYWNlOwoJCWxldCBiID0gZGVsZXRlQWZ0ZXIucmVwbGFjZUFsbFdpdGgoYSwgJyQxJyk7CgkJbGV0IGMgPSBkZWxldGVCZWZvcmUucmVwbGFjZUFsbFdpdGgoYiwgJyQxJyk7CgkJYwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _deleteAfter = _RegularExpression_2("([\\[\\(])\\s+", "g");
    let _deleteBefore = _RegularExpression_2("\\s+([\\]\\)\\.])", "g");
    let _a = _normalizeWhitespace_1(_self);
    let _b = _replaceAllWith_3(_deleteAfter, _a, "$1");
    let _c = _replaceAllWith_3(_deleteBefore, _b, "$1");
    return _c;
  }, ["self"]),
], [
  ["splOperatorNameToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLnNwbE9wZXJhdG9yTmFtZVRhYmxlCgkJLmtleUF0VmFsdWVJZkFic2VudChzZWxmKSB7CgkJCW5pbAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _keyAtValueIfAbsent_3(
      _splOperatorNameTable_1(_system),
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self"]),
], [
  ["splOperatorSymbolToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLnNwbE9wZXJhdG9yU3ltYm9sVGFibGUKCQkuYXRJZkFic2VudChzZWxmKSB7CgkJCW5pbAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _splOperatorSymbolTable_1(_system),
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self"]),
], [
  ["splOperatorTokenName"],
  ["self", "table"],
  "eyA6c2VsZiA6dGFibGUgfAoJCXNlbGYuaXNTcGxPcGVyYXRvclRva2VuLmlmIHsKCQkJc2VsZi5zcGxQdW5jdHVhdGlvblRva2VuTmFtZSh0YWJsZSkKCQl9IHsKCQkJc2VsZi5lcnJvcignc3BsT3BlcmF0b3JUb2tlbk5hbWU6IG5vdCBvcGVyYXRvciB0b2tlbicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _table) {
    /* Statements */
    return _if_3(
      _isSplOperatorToken_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _splPunctuationTokenName_2(_self, _table);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "splOperatorTokenName: not operator token");
      }, []),
    );
  }, ["self", "table"]),
], [
  ["splOperatorTokenName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcGxPcGVyYXRvclRva2VuTmFtZSgKCQkJc3lzdGVtLnNwbFB1bmN0dWF0aW9uQ2hhcmFjdGVyTmFtZVRhYmxlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splOperatorTokenName_2(
      _self,
      _splPunctuationCharacterNameTable_1(_system),
    );
  }, ["self"]),
], [
  ["splParseExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRyZWUgPSBzZWxmLnNwbFBhcnNlVHJlZTsKCQlsZXQgZiA9IHsgOmUgfAoJCQlsZXQgbyA9IGUuZmlyc3Q7CgkJCWxldCBwID0gZS5hbGxCdXRGaXJzdDsKCQkJby5jYXNlT2YoCgkJCQlbCgkJCQkJJ0FwcGx5JyAtPiB7CgkJCQkJCVN5bWJvbGljRXhwcmVzc2lvbihmKHBbMV0pLCBwLmFsbEJ1dEZpcnN0LmNvbGxlY3QoZi8xKSkKCQkJCQl9LAoJCQkJCSdBcmd1bWVudHMnIC0+IHsKCQkJCQkJU3ltYm9saWNFeHByZXNzaW9uKCfwnZOQJywgcC5jb2xsZWN0KGYvMSkpCgkJCQkJfSwKCQkJCQknQXNzaWdubWVudCcgLT4gewoJCQkJCQlTeW1ib2xpY0V4cHJlc3Npb24oJ+KGkCcsIHAuY29sbGVjdChmLzEpKQoJCQkJCX0sCgkJCQkJJ0Z1bmN0aW9uJyAtPiB7CgkJCQkJCVN5bWJvbGljRXhwcmVzc2lvbign8J2chicsIHAuY29sbGVjdChmLzEpKQoJCQkJCX0sCgkJCQkJJ0lkZW50aWZpZXInIC0+IHsKCQkJCQkJU3ltYm9sKHBbMV0pCgkJCQkJfSwKCQkJCQknSW50ZWdlcicgLT4gewoJCQkJCQlwWzFdLnBhcnNlSW50ZWdlckxpdGVyYWwKCQkJCQl9LAoJCQkJCSdMZXQnIC0+IHsKCQkJCQkJU3ltYm9saWNFeHByZXNzaW9uKCfiiZQnLCBwLmNvbGxlY3QoZi8xKSkKCQkJCQl9LAoJCQkJCSdMaXN0JyAtPiB7CgkJCQkJCVN5bWJvbGljRXhwcmVzc2lvbign8J2TmycsIHAuY29sbGVjdChmLzEpKQoJCQkJCX0sCgkJCQkJJ09wZXJhdG9yJyAtPiB7CgkJCQkJCVN5bWJvbChwWzFdKQoJCQkJCX0sCgkJCQkJJ1Byb2dyYW0nIC0+IHsKCQkJCQkJU3ltYm9saWNFeHByZXNzaW9uKCfwnZKrJywgcC5jb2xsZWN0KGYvMSkpCgkJCQkJfSwKCQkJCQknUmVzZXJ2ZWRJZGVudGlmaWVyJyAtPiB7CgkJCQkJCXBbMV0uY2FzZU9mKAoJCQkJCQkJWwoJCQkJCQkJCSdmYWxzZScgLT4geyBmYWxzZSB9LAoJCQkJCQkJCSduaWwnIC0+IHsgbmlsIH0sCgkJCQkJCQkJJ3RydWUnIC0+IHsgdHJ1ZSB9CgkJCQkJCQldCgkJCQkJCSkKCQkJCQl9LAoJCQkJCSdGbG9hdCcgLT4gewoJCQkJCQlwWzFdLnBhcnNlRmxvYXQKCQkJCQl9LAoJCQkJCSdTbWFsbEludGVnZXInIC0+IHsKCQkJCQkJcFsxXS5wYXJzZVNtYWxsSW50ZWdlcigxMEwpCgkJCQkJfSwKCQkJCQknU3RhdGVtZW50cycgLT4gewoJCQkJCQlwLmNvbGxlY3QoZi8xKQoJCQkJCX0KCQkJCV0KCQkJKSB7CgkJCQlzZWxmLmVycm9yKCdTdHJpbmc+PnNwbFBhcnNlRXhwcmVzc2lvbicsIFtvXSkKCQkJfQoJCX07CgkJZih0cmVlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _tree = _splParseTree_1(_self);
    let _f_1 = sl.annotateFunction(function (_e) {
      /* Statements */
      let _o = _first_1(_e);
      let _p = _allButFirst_1(_e);
      return _caseOf_3(
        _o,
        [
          _hyphenMinusGreaterThanSign_2(
            "Apply",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2(
                _f_1(_at_2(_p, 1n)),
                _collect_2(_allButFirst_1(_p), _f_1),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Arguments",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("𝓐", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Assignment",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("←", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Function",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("𝜆", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Identifier",
            sl.annotateFunction(function () {
              /* Statements */
              return _Symbol_1(_at_2(_p, 1n));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Integer",
            sl.annotateFunction(function () {
              /* Statements */
              return _parseIntegerLiteral_1(_at_2(_p, 1n));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Let",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("≔", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "List",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("𝓛", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Operator",
            sl.annotateFunction(function () {
              /* Statements */
              return _Symbol_1(_at_2(_p, 1n));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Program",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("𝒫", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "ReservedIdentifier",
            sl.annotateFunction(function () {
              /* Statements */
              return _caseOf_2(_at_2(_p, 1n), [
                _hyphenMinusGreaterThanSign_2(
                  "false",
                  sl.annotateFunction(function () {
                    /* Statements */
                    return false;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  "nil",
                  sl.annotateFunction(function () {
                    /* Statements */
                    return null;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  "true",
                  sl.annotateFunction(function () {
                    /* Statements */
                    return true;
                  }, []),
                ),
              ]);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Float",
            sl.annotateFunction(function () {
              /* Statements */
              return _parseFloat_1(_at_2(_p, 1n));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "SmallInteger",
            sl.annotateFunction(function () {
              /* Statements */
              return _parseSmallInteger_2(_at_2(_p, 1n), 10n);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Statements",
            sl.annotateFunction(function () {
              /* Statements */
              return _collect_2(_p, _f_1);
            }, []),
          ),
        ],
        sl.annotateFunction(function () {
          /* Statements */
          return _error_3(_self, "String>>splParseExpression", [_o]);
        }, []),
      );
    }, ["e"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_tree);
  }, ["self"]),
], [
  ["splParseTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wucmV3cml0ZVNsVG9Bc3QoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.rewriteSlToAst(_self);
  }, ["self"]),
], [
  ["splPunctuationTokenName"],
  ["self", "table"],
  "eyA6c2VsZiA6dGFibGUgfAoJCXNlbGYuY2hhcmFjdGVycy5jb2xsZWN0IHsgOmxldHRlciB8CgkJCXRhYmxlW2xldHRlcl0KCQl9LmNhbWVsQ2FzZS5zdHJpbmdDYXRlbmF0ZQoJfQ==",
  sl.annotateFunction(function (_self, _table) {
    /* Statements */
    return _stringCatenate_1(
      _camelCase_1(
        _collect_2(
          _characters_1(_self),
          sl.annotateFunction(function (_letter) {
            /* Statements */
            return _at_2(_table, _letter);
          }, ["letter"]),
        ),
      ),
    );
  }, ["self", "table"]),
], [
  ["splPunctuationTokenName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcGxQdW5jdHVhdGlvblRva2VuTmFtZSgKCQkJc3lzdGVtLnNwbFB1bmN0dWF0aW9uQ2hhcmFjdGVyTmFtZVRhYmxlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splPunctuationTokenName_2(
      _self,
      _splPunctuationCharacterNameTable_1(_system),
    );
  }, ["self"]),
], [
  ["splSimplify"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wucmV3cml0ZVNsVG9Db3JlKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.rewriteSlToCore(_self);
  }, ["self"]),
]]);
