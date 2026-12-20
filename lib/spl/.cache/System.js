/*  Requires: Function Integer String  */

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
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBEYXRlLm5vdygpIC8gMTAwMC4wOwoJCT4KCX0=",
  function (_unused) {
    return Date.now() / 1000.0;
  },
], [
  ["absoluteTimeInMilliseconds"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBEYXRlLm5vdygpOwoJCT4KCX0=",
  function (_unused) {
    return Date.now();
  },
], [
  ["byteOrdering"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xpdHRsZUVuZGlhbi5pZiB7CgkJCS0xTAoJCX0gewoJCQkxTAoJCX0KCX0=",
  function (_self) {
    return _if_3(_isLittleEndian_1(_self), function () {
      return -1n;
    }, function () {
      return 1n;
    });
  },
], [
  ["cache"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSkgLT4gTWFwICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuY2FjaGU7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.cache;
  },
], [
  ["caches"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSkgLT4gQ2FjaGVTdG9yYWdlICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEud2luZG93LmNhY2hlczsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.window.caches;
  },
], [
  ["consoleClear"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnNvbGUuY2xlYXI7CgkJPgoJCW5pbAoJfQ==",
  function (_unused) {
    console.clear;
    return null;
  },
], [
  ["consoleError"],
  ["unused", "message"],
  "eyA6dW51c2VkIDptZXNzYWdlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAyID0gX21lc3NhZ2U7CgkJY29uc29sZS5lcnJvcihwMik7CgkJPgoJCW5pbAoJfQ==",
  function (_unused, _message) {
    const p2 = _message;
    console.error(p2);
    return null;
  },
], [
  ["consoleNotification"],
  ["unused", "message"],
  "eyA6dW51c2VkIDptZXNzYWdlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAyID0gX21lc3NhZ2U7CgkJY29uc29sZS5sb2cocDIpOwoJCT4KCQluaWwKCX0=",
  function (_unused, _message) {
    const p2 = _message;
    console.log(p2);
    return null;
  },
], [
  ["consoleWarning"],
  ["unused", "message"],
  "eyA6dW51c2VkIDptZXNzYWdlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAyID0gX21lc3NhZ2U7CgkJY29uc29sZS53YXJuKHAyKTsKCQk+CgkJbmlsCgl9",
  function (_unused, _message) {
    const p2 = _message;
    console.warn(p2);
    return null;
  },
], [
  ["evaluate"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5ldmFsdWF0ZU5vdGlmeWluZyhhU3RyaW5nKSB7IDplcnIgfAoJCQlzZWxmLmNvbnNvbGVFcnJvcihlcnIucHJpbnRTdHJpbmcpCgkJfQoJfQ==",
  function (_self, _aString) {
    return _evaluateNotifying_3(_self, _aString, function (_err) {
      return _consoleError_2(_self, _printString_1(_err));
    });
  },
], [
  ["evaluateFile"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCWxldCBmaWxlVGV4dCA9IHNlbGYucmVhZFRleHRGaWxlKGZpbGVOYW1lKTsKCQlzZWxmLmV2YWx1YXRlKGZpbGVUZXh0KQoJfQ==",
  function (_self, _fileName) {
    let _fileText = _readTextFile_2(_self, _fileName);
    return _evaluate_2(_self, _fileText);
  },
], [
  ["evaluateHostLanguage"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9hU3RyaW5nOwoJCS8qIE5ldmVyIHVzZSBkaXJlY3QgZXZhbCEgKi8KCQlyZXR1cm4gZXZhbD8uKGAidXNlIHN0cmljdCI7ICR7cDF9YCk7CgkJPgoJfQ==",
  function (_self, _aString) {
    const p1 = _aString;
    /* Never use direct eval! */
    return eval?.(`"use strict"; ${p1}`);
  },
], [
  ["evaluateNotifying"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCXsKCQkJc2VsZi5ldmFsdWF0ZU9yU2lnbmFsRXJyb3IoYVN0cmluZykKCQl9LmlmRXJyb3IgeyA6ZXJyIHwKCQkJYUZ1bmN0aW9uKGVycikKCQl9Cgl9",
  function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    );

    return _ifError_2(function () {
      return _evaluateOrSignalError_2(_self, _aString);
    }, function (_err) {
      return _aFunction_1(_err);
    });
  },
], [
  ["evaluateOrSignalError"],
  ["unused", "aString"],
  "eyA6dW51c2VkIDphU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAyID0gX2FTdHJpbmc7CgkJcmV0dXJuIHNsLmV2YWx1YXRlRm9yU2lnbmFsbGluZygnKkludGVyYWN0aXZlKicsIHAyKTsKCQk+Cgl9",
  function (_unused, _aString) {
    const p2 = _aString;
    return sl.evaluateForSignalling("*Interactive*", p2);
  },
], [
  ["evaluateUrl"],
  ["self", "url"],
  "eyA6c2VsZiA6dXJsIHwKCQl1cmwuZmV0Y2hUZXh0LnRoZW4geyA6dXJsVGV4dCB8CgkJCXNlbGYuZXZhbHVhdGUodXJsVGV4dCkKCQl9Cgl9",
  function (_self, _url) {
    return _then_2(_fetchText_1(_url), function (_urlText) {
      return _evaluate_2(_self, _urlText);
    });
  },
], [
  ["floatEpsilon"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBOdW1iZXIuRVBTSUxPTjsKCQk+Cgl9",
  function (_unused) {
    return Number.EPSILON;
  },
], [
  ["floatMax"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBOdW1iZXIuTUFYX1ZBTFVFOwoJCT4KCX0=",
  function (_unused) {
    return Number.MAX_VALUE;
  },
], [
  ["floatMin"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBOdW1iZXIuTUlOX1ZBTFVFOwoJCT4KCX0=",
  function (_unused) {
    return Number.MIN_VALUE;
  },
], [
  ["homeDirectory"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbnZpcm9ubWVudFZhcmlhYmxlKCdIT01FJykuaWZOaWwgewoJCQlzZWxmLmVycm9yKCdob21lRGlyZWN0b3J5OiBub3Qgc2V0JykKCQl9Cgl9",
  function (_self) {
    return _ifNil_2(_environmentVariable_2(_self, "HOME"), function () {
      return _error_2(_self, "homeDirectory: not set");
    });
  },
], [
  ["hostNextRandomFloat"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBNYXRoLnJhbmRvbSgpOwoJCT4KCX0=",
  function (_unused) {
    return Math.random();
  },
], [
  ["isBigEndian"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkxLjAudW5zaWduZWQzMkJpdFdvcmRMaXN0WzFdID0gMTZiM0ZGMDAwMDAKCX0=",
  function (_unused) {
    return _equalsSign_2(_at_2(_unsigned32BitWordList_1(1.0), 1n), 1072693248n);
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    return _isIdentical_2(_self, _anObject);
  },
], [
  ["isLittleEndian"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JpZ0VuZGlhbi5ub3QKCX0=",
  function (_self) {
    return _not_1(_isBigEndian_1(_self));
  },
], [
  ["localStorage"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSkgLT4gU3RvcmFnZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLndpbmRvdy5sb2NhbFN0b3JhZ2U7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.window.localStorage;
  },
], [
  ["localTimeZoneOffsetInMinutes"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCWNvbnN0IHIgPSBuZXcgRGF0ZSgwKTsKCQlyZXR1cm4gci5nZXRUaW1lem9uZU9mZnNldCgpOwoJCT4KCX0=",
  function (_unused) {
    const r = new Date(0);
    return r.getTimezoneOffset();
  },
], [
  ["methodDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSkgLT4gTWFwICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEubWV0aG9kRGljdGlvbmFyeTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.methodDictionary;
  },
], [
  ["nextRandomFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5kb21OdW1iZXJHZW5lcmF0b3IubmV4dAoJfQ==",
  function (_self) {
    return _next_1(_randomNumberGenerator_1(_self));
  },
], [
  ["packageDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSkgLT4gTWFwICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucGFja2FnZURpY3Rpb25hcnk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.packageDictionary;
  },
], [
  ["printLine", "postLine"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jb25zb2xlTm90aWZpY2F0aW9uKGFTdHJpbmcpCgl9",
  function (_self, _aString) {
    return _consoleNotification_2(_self, _aString);
  },
], [
  ["pseudoSlotNameList"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlbCgkJCSdjYWNoZScsCgkJCSdtZXRob2REaWN0aW9uYXJ5JywKCQkJJ3RyYWl0RGljdGlvbmFyeScsCgkJCSd0eXBlRGljdGlvbmFyeScsCgkJCSdwYWNrYWdlRGljdGlvbmFyeScsCgkJCSd3aW5kb3cnLAoJCQknbGlicmFyeScsIC8qIFBhY2thZ2UgKi8KCQkJJ3RyYW5zY3JpcHQnIC8qIFBhY2thZ2UgKi8KCQldCgl9",
  function (_unused) {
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
  },
], [
  ["randomByteArray"],
  ["unused", "anInteger"],
  "eyA6dW51c2VkIDphbkludGVnZXIgfAoJCTxwcmltaXRpdmU6CS8qIChTeXN0ZW0sIEludGVnZXIpIC0+IEJ5dGVBcnJheSAqLwoJCWNvbnN0IHAyID0gX2FuSW50ZWdlcjsKCQlsZXQgYnl0ZUFycmF5ID0gbmV3IFVpbnQ4QXJyYXkoTnVtYmVyKHAyKSk7CgkJY3J5cHRvLmdldFJhbmRvbVZhbHVlcyhieXRlQXJyYXkpOwoJCXJldHVybiBieXRlQXJyYXk7CgkJPgoJfQ==",
  function (_unused, _anInteger) {
    const p2 = _anInteger;
    let byteArray = new Uint8Array(Number(p2));
    crypto.getRandomValues(byteArray);
    return byteArray;
  },
], [
  ["randomNumberGenerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3JhbmRvbU51bWJlckdlbmVyYXRvcicpIHsKCQkJU2ZjMzIoCgkJCQlzZWxmLmFic29sdXRlVGltZS5yb3VuZAoJCQkpCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "randomNumberGenerator", function () {
      return _Sfc32_1(_round_1(_absoluteTime_1(_self)));
    });
  },
], [
  ["seedRandom"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJc2VsZi5yYW5kb21OdW1iZXJHZW5lcmF0b3IuaW5pdGlhbGl6ZSEoc2VlZCkKCX0=",
  function (_self, _seed) {
    return _initializeInPlace_2(_randomNumberGenerator_1(_self), _seed);
  },
], [
  ["sessionStorage"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53aW5kb3cuc2Vzc2lvblN0b3JhZ2UKCX0=",
  function (_self) {
    return _sessionStorage_1(_window_1(_self));
  },
], [
  ["sessionTime"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBwZXJmb3JtYW5jZS5ub3coKSAvIDEwMDAuMDsKCQk+Cgl9",
  function (_unused) {
    return performance.now() / 1000.0;
  },
], [
  ["sessionTimeInMilliseconds"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBwZXJmb3JtYW5jZS5ub3coKTsKCQk+Cgl9",
  function (_unused) {
    return performance.now();
  },
], [
  ["smallIntegerMax"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBOdW1iZXIuTUFYX1NBRkVfSU5URUdFUjsKCQk+Cgl9",
  function (_unused) {
    return Number.MAX_SAFE_INTEGER;
  },
], [
  ["smallIntegerMin"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBGbG9hdCAqLwoJCXJldHVybiBOdW1iZXIuTUlOX1NBRkVfSU5URUdFUjsKCQk+Cgl9",
  function (_unused) {
    return Number.MIN_SAFE_INTEGER;
  },
], [
  ["splDirectory"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbnZpcm9ubWVudFZhcmlhYmxlKCdTUExfRElSJykuaWZOaWwgewoJCQlzZWxmLmVycm9yKCdzcGxEaXJlY3Rvcnk6IG5vdCBzZXQnKQoJCX0KCX0=",
  function (_self) {
    return _ifNil_2(_environmentVariable_2(_self, "SPL_DIR"), function () {
      return _error_2(_self, "splDirectory: not set");
    });
  },
], [
  ["splFileName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJJyUvJScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnNwbERpcmVjdG9yeSwKCQkJCWFTdHJpbmcKCQkJXQoJCSkKCX0=",
  function (_self, _aString) {
    return _format_2("%/%", [_splDirectory_1(_self), _aString]);
  },
], [
  ["splOperatorCharacters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NwbE9wZXJhdG9yQ2hhcmFjdGVycycpIHsKCQkJJyYqXkAkPSE+LTwjJSs/XFwvfnwnLmNoYXJhY3RlcnMKCQl9Cgl9",
  function (_self) {
    return _cached_3(_self, "splOperatorCharacters", function () {
      return _characters_1("&*^@$=!>-<#%+?\\/~|");
    });
  },
], [
  ["splOperatorNameTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRhYmxlID0gc2VsZi5zcGxQdW5jdHVhdGlvbkNoYXJhY3Rlck5hbWVUYWJsZTsKCQlzZWxmLmNhY2hlZCgnc3BsT3BlcmF0b3JOYW1lVGFibGUnKSB7CgkJCVsKCQkJCScmICogXiBAICQgPSAhID4gLSA8ICMgJSArID8gXFwgLyB+IHwnCgkJCQknJiYgQCogQD4gPT0gIV4gIT4gISsgIX4gPj0gPj4gPn4gLT4gLSA8PSA8ISA8LSA8PCA8fiArKyBcXFxcIC8vICE9ICE9PSB8fCcKCQkJCSc+Pj4gPD0+ICsrKycKCQkJXS5jb2xsZWN0KHdvcmRzLzEpLisrLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoIC0+IGVhY2guc3BsT3BlcmF0b3JUb2tlbk5hbWUodGFibGUpCgkJCX0uUmVjb3JkCgkJfQoJfQ==",
  function (_self) {
    let _table = _splPunctuationCharacterNameTable_1(_self);
    return _cached_3(_self, "splOperatorNameTable", function () {
      return _Record_1(
        _collect_2(
          _plusSignPlusSign_1(
            _collect_2([
              "& * ^ @ $ = ! > - < # % + ? \\ / ~ |",
              "&& @* @> == !^ !> !+ !~ >= >> >~ -> - <= <! <- << <~ ++ \\\\ // != !== ||",
              ">>> <=> +++",
            ], _words_1),
          ),
          function (_each) {
            return _hyphenMinusGreaterThanSign_2(
              _each,
              _splOperatorTokenName_2(_each, _table),
            );
          },
        ),
      );
    });
  },
], [
  ["splOperatorSymbolTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NwbE9wZXJhdG9yU3ltYm9sVGFibGUnKSB7CgkJCSgKCQkJCWRpdmlkZTogJy8nLAoJCQkJZXF1YWw6ICc9JywKCQkJCWdyZWF0ZXI6ICc+JywKCQkJCWdyZWF0ZXJFcXVhbDogJz49JywKCQkJCWlkZW50aWNhbDogJz09JywKCQkJCWxlc3M6ICc8JywKCQkJCWxlc3NFcXVhbDogJzw9JywKCQkJCW1vZDogJyUnLAoJCQkJbmVnYXRlOiAnLScsCgkJCQlub25pZGVudGljYWw6ICchPScsCgkJCQlwbHVzOiAnKycsCgkJCQlwb3dlcjogJ14nLAoJCQkJcXVvdGllbnQ6ICcvLycsCgkJCQlyZW1haW5kZXI6ICdcXFxcJywKCQkJCXNpbWlsYXI6ICd+JywKCQkJCXN1YnRyYWN0OiAnLScsCgkJCQl0aW1lczogJyonLAoJCQkJdW5lcXVhbDogJyE9JwoJCQkpCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "splOperatorSymbolTable", function () {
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
    });
  },
], [
  ["splPunctuationCharacterNameTable"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBSZWNvcmQgKi8KCQlyZXR1cm4gc2wuc3BsUHVuY3R1YXRpb25DaGFyYWN0ZXJOYW1lVGFibGU7CgkJPgoJfQ==",
  function (_unused) {
    return sl.splPunctuationCharacterNameTable;
  },
], [
  ["splPunctuationCharacters"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBTdHJpbmdbXSAqLwoJCXJldHVybiBzbC5zcGxQdW5jdHVhdGlvbkNoYXJhY3RlcnMuc3BsaXQoJycpOwoJCT4KCX0=",
  function (_unused) {
    return sl.splPunctuationCharacters.split("");
  },
], [
  ["splUrl"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJVXJsKCdodHRwczovL3JvaGFuZHJhcGUubmV0L3N3L3NwbC8nICsrIGFTdHJpbmcpCgl9",
  function (_self, _aString) {
    return _Url_1(
      _plusSignPlusSign_2("https://rohandrape.net/sw/spl/", _aString),
    );
  },
], [
  ["timing"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCWxldCBiZWdpblRpbWUgPSBzZWxmLnNlc3Npb25UaW1lOwoJCWxldCBhbnN3ZXIgPSBhRnVuY3Rpb24oKTsKCQlsZXQgZW5kVGltZSA9IHNlbGYuc2Vzc2lvblRpbWU7CgkJW2VuZFRpbWUgLSBiZWdpblRpbWUsIGFuc3dlcl0KCX0=",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    let _beginTime = _sessionTime_1(_self);
    let _answer = _aFunction_0();
    let _endTime = _sessionTime_1(_self);
    return [_hyphenMinus_2(_endTime, _beginTime), _answer];
  },
], [
  ["traitDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSkgLT4gTWFwICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudHJhaXREaWN0aW9uYXJ5OwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.traitDictionary;
  },
], [
  ["typeDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSkgLT4gTWFwICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudHlwZURpY3Rpb25hcnk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.typeDictionary;
  },
], [
  ["uniqueIdentifier"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuY2FjaGVkKCd1bmlxdWVJZGVudGlmaWVyJykgewoJCQkxTAoJCX07CgkJc2VsZi5jYWNoZVsndW5pcXVlSWRlbnRpZmllciddIDo9IGFuc3dlciArIDFMOwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = _cached_3(_self, "uniqueIdentifier", function () {
      return 1n;
    });
    _putInPlace_3(
      _cache_1(_self),
      "uniqueIdentifier",
      _plusSign_2(_answer, 1n),
    );
    return _answer;
  },
], [
  ["uniqueIdentifier"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNhY2hlWyd1bmlxdWVJZGVudGlmaWVyJ10gOj0gYW5JbnRlZ2VyCgl9",
  function (_self, _anInteger) {
    return _putInPlace_3(_cache_1(_self), "uniqueIdentifier", _anInteger);
  },
], [
  ["window"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSkgLT4gV2luZG93ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEud2luZG93OwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.window;
  },
]]);
_declareMethodList_3(["Function"], "System", [[
  ["once"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlsZXQgY2FjaGUgPSBzeXN0ZW0uY2FjaGVkKCdvbmNlQ2FjaGUnKSB7CgkJCVdlYWtNYXAoKQoJCX07CgkJY2FjaGUuYXRJZkFic2VudFB1dCEoc2VsZi8wKSB7CgkJCXNlbGYoKQoJCX0KCX0=",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    let _cache = _cached_3(_system, "onceCache", function () {
      return _WeakMap_0();
    });
    return _atIfAbsentPutInPlace_3(_cache, _self_0, function () {
      return _self_0();
    });
  },
], [
  ["once"],
  ["self/0", "where", "key"],
  "eyA6c2VsZi8wIDp3aGVyZSA6a2V5IHwKCQl3aGVyZS5jYWNoZWQoa2V5LCBzZWxmLzApCgl9",
  function (_self_0, _where, _key) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _where, _key",
    );

    return _cached_3(_where, _key, _self_0);
  },
]]);
_declareMethodList_3(["Function"], "System", [[
  ["repeatedTiming"],
  ["self/0", "interval"],
  "eyA6c2VsZi8wIDppbnRlcnZhbCB8CgkJbGV0IHRpbWVMaXN0ID0gW107CgkJbGV0IGN1cnJlbnRUaW1lID0gc3lzdGVtLnNlc3Npb25UaW1lOwoJCWxldCBlbmRUaW1lID0gY3VycmVudFRpbWUgKyBpbnRlcnZhbDsKCQlsZXQgYW5zd2VyID0gc2VsZigpOwoJCXsKCQkJbGV0IHByZXZpb3VzVGltZSA9IGN1cnJlbnRUaW1lOwoJCQljdXJyZW50VGltZSA6PSBzeXN0ZW0uc2Vzc2lvblRpbWU7CgkJCXRpbWVMaXN0LmFkZCEoY3VycmVudFRpbWUgLSBwcmV2aW91c1RpbWUpOwoJCQljdXJyZW50VGltZSA8IGVuZFRpbWUKCQl9LndoaWxlVHJ1ZSB7CgkJCXNlbGYoKQoJCX07CgkJWwoJCQl0aW1lTGlzdC50cmltbWVkTWVhbihbMC4yNSAwLjI1XSksCgkJCWFuc3dlcgoJCV0KCX0=",
  function (_self_0, _interval) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _interval",
    );

    let _timeList = [];
    let _currentTime = _sessionTime_1(_system);
    let _endTime = _plusSign_2(_currentTime, _interval);
    let _answer = _self_0();
    _whileTrue_2(function () {
      let _previousTime = _currentTime;
      _currentTime = _sessionTime_1(_system);
      _addInPlace_2(_timeList, _hyphenMinus_2(_currentTime, _previousTime));
      return _lessThanSign_2(_currentTime, _endTime);
    }, function () {
      return _self_0();
    });
    return [_trimmedMean_2(_timeList, [0.25, 0.25]), _answer];
  },
], [
  ["timing"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQlzeXN0ZW0udGltaW5nKHNlbGYvMCkKCX0=",
  function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    );

    return _timing_2(_system, _self_0);
  },
]]);
_declareMethodList_3(["Integer", "String"], "System", [[
  ["seedRandom"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNlZWRSYW5kb20oc2VsZikKCX0=",
  function (_self) {
    return _seedRandom_2(_system, _self);
  },
]]);
_declareMethodList_3(["String"], "System", [[
  ["isSplOperatorCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNsLmlzU3BsT3BlcmF0b3JDaGFyYWN0ZXIocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return sl.isSplOperatorCharacter(p1);
  },
], [
  ["isSplOperatorToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNsLmlzU3BsT3BlcmF0b3JUb2tlbihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sl.isSplOperatorToken(p1);
  },
], [
  ["isSplPunctuationCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNsLmlzU3BsUHVuY3R1YXRpb25DaGFyYWN0ZXIocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return sl.isSplPunctuationCharacter(p1);
  },
], [
  ["isSplPunctuationToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNsLmlzU3BsUHVuY3R1YXRpb25Ub2tlbihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sl.isSplPunctuationToken(p1);
  },
], [
  ["isSplSyntaxCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNsLmlzU3BsU3ludGF4Q2hhcmFjdGVyKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return sl.isSplSyntaxCharacter(p1);
  },
], [
  ["isSplSyntaxToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNsLmlzU3BsU3ludGF4VG9rZW4ocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return sl.isSplSyntaxToken(p1);
  },
], [
  ["splCondenseProgramText"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGRlbGV0ZUFmdGVyID0gUmVndWxhckV4cHJlc3Npb24oCgkJCScoW1xcW1xcKF0pXFxzKycsCgkJCSdnJwoJCSk7CgkJbGV0IGRlbGV0ZUJlZm9yZSA9IFJlZ3VsYXJFeHByZXNzaW9uKAoJCQknXFxzKyhbXFxdXFwpXFwuXSknLAoJCQknZycKCQkpOwoJCWxldCBhID0gc2VsZi5ub3JtYWxpemVXaGl0ZXNwYWNlOwoJCWxldCBiID0gZGVsZXRlQWZ0ZXIucmVwbGFjZUFsbFdpdGgoYSwgJyQxJyk7CgkJbGV0IGMgPSBkZWxldGVCZWZvcmUucmVwbGFjZUFsbFdpdGgoYiwgJyQxJyk7CgkJYwoJfQ==",
  function (_self) {
    let _deleteAfter = _RegularExpression_2("([\\[\\(])\\s+", "g");
    let _deleteBefore = _RegularExpression_2("\\s+([\\]\\)\\.])", "g");
    let _a = _normalizeWhitespace_1(_self);
    let _b = _replaceAllWith_3(_deleteAfter, _a, "$1");
    let _c = _replaceAllWith_3(_deleteBefore, _b, "$1");
    return _c;
  },
], [
  ["splOperatorNameToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLnNwbE9wZXJhdG9yTmFtZVRhYmxlCgkJLmtleUF0VmFsdWVJZkFic2VudChzZWxmKSB7CgkJCW5pbAoJCX0KCX0=",
  function (_self) {
    return _keyAtValueIfAbsent_3(
      _splOperatorNameTable_1(_system),
      _self,
      function () {
        return null;
      },
    );
  },
], [
  ["splOperatorSymbolToken"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLnNwbE9wZXJhdG9yU3ltYm9sVGFibGUKCQkuYXRJZkFic2VudChzZWxmKSB7CgkJCW5pbAoJCX0KCX0=",
  function (_self) {
    return _atIfAbsent_3(
      _splOperatorSymbolTable_1(_system),
      _self,
      function () {
        return null;
      },
    );
  },
], [
  ["splOperatorTokenName"],
  ["self", "table"],
  "eyA6c2VsZiA6dGFibGUgfAoJCXNlbGYuaXNTcGxPcGVyYXRvclRva2VuLmlmIHsKCQkJc2VsZi5zcGxQdW5jdHVhdGlvblRva2VuTmFtZSh0YWJsZSkKCQl9IHsKCQkJc2VsZi5lcnJvcignc3BsT3BlcmF0b3JUb2tlbk5hbWU6IG5vdCBvcGVyYXRvciB0b2tlbicpCgkJfQoJfQ==",
  function (_self, _table) {
    return _if_3(_isSplOperatorToken_1(_self), function () {
      return _splPunctuationTokenName_2(_self, _table);
    }, function () {
      return _error_2(_self, "splOperatorTokenName: not operator token");
    });
  },
], [
  ["splOperatorTokenName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcGxPcGVyYXRvclRva2VuTmFtZSgKCQkJc3lzdGVtLnNwbFB1bmN0dWF0aW9uQ2hhcmFjdGVyTmFtZVRhYmxlCgkJKQoJfQ==",
  function (_self) {
    return _splOperatorTokenName_2(
      _self,
      _splPunctuationCharacterNameTable_1(_system),
    );
  },
], [
  ["splParseExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRyZWUgPSBzZWxmLnNwbFBhcnNlVHJlZTsKCQlsZXQgZiA9IHsgOmUgfAoJCQlsZXQgbyA9IGUuZmlyc3Q7CgkJCWxldCBwID0gZS5hbGxCdXRGaXJzdDsKCQkJby5jYXNlT2YoCgkJCQlbCgkJCQkJJ0FwcGx5JyAtPiB7CgkJCQkJCVN5bWJvbGljRXhwcmVzc2lvbihmKHBbMV0pLCBwLmFsbEJ1dEZpcnN0LmNvbGxlY3QoZi8xKSkKCQkJCQl9LAoJCQkJCSdBcmd1bWVudHMnIC0+IHsKCQkJCQkJU3ltYm9saWNFeHByZXNzaW9uKCfwnZOQJywgcC5jb2xsZWN0KGYvMSkpCgkJCQkJfSwKCQkJCQknQXNzaWdubWVudCcgLT4gewoJCQkJCQlTeW1ib2xpY0V4cHJlc3Npb24oJ+KGkCcsIHAuY29sbGVjdChmLzEpKQoJCQkJCX0sCgkJCQkJJ0Z1bmN0aW9uJyAtPiB7CgkJCQkJCVN5bWJvbGljRXhwcmVzc2lvbign8J2chicsIHAuY29sbGVjdChmLzEpKQoJCQkJCX0sCgkJCQkJJ0lkZW50aWZpZXInIC0+IHsKCQkJCQkJU3ltYm9sKHBbMV0pCgkJCQkJfSwKCQkJCQknSW50ZWdlcicgLT4gewoJCQkJCQlwWzFdLnBhcnNlSW50ZWdlckxpdGVyYWwKCQkJCQl9LAoJCQkJCSdMZXQnIC0+IHsKCQkJCQkJU3ltYm9saWNFeHByZXNzaW9uKCfiiZQnLCBwLmNvbGxlY3QoZi8xKSkKCQkJCQl9LAoJCQkJCSdMaXN0JyAtPiB7CgkJCQkJCVN5bWJvbGljRXhwcmVzc2lvbign8J2TmycsIHAuY29sbGVjdChmLzEpKQoJCQkJCX0sCgkJCQkJJ09wZXJhdG9yJyAtPiB7CgkJCQkJCVN5bWJvbChwWzFdKQoJCQkJCX0sCgkJCQkJJ1Byb2dyYW0nIC0+IHsKCQkJCQkJU3ltYm9saWNFeHByZXNzaW9uKCfwnZKrJywgcC5jb2xsZWN0KGYvMSkpCgkJCQkJfSwKCQkJCQknUmVzZXJ2ZWRJZGVudGlmaWVyJyAtPiB7CgkJCQkJCXBbMV0uY2FzZU9mKAoJCQkJCQkJWwoJCQkJCQkJCSdmYWxzZScgLT4geyBmYWxzZSB9LAoJCQkJCQkJCSduaWwnIC0+IHsgbmlsIH0sCgkJCQkJCQkJJ3RydWUnIC0+IHsgdHJ1ZSB9CgkJCQkJCQldCgkJCQkJCSkKCQkJCQl9LAoJCQkJCSdGbG9hdCcgLT4gewoJCQkJCQlwWzFdLnBhcnNlRmxvYXQKCQkJCQl9LAoJCQkJCSdTbWFsbEludGVnZXInIC0+IHsKCQkJCQkJcFsxXS5wYXJzZVNtYWxsSW50ZWdlcigxMEwpCgkJCQkJfSwKCQkJCQknU3RhdGVtZW50cycgLT4gewoJCQkJCQlwLmNvbGxlY3QoZi8xKQoJCQkJCX0KCQkJCV0KCQkJKSB7CgkJCQlzZWxmLmVycm9yKCdTdHJpbmc+PnNwbFBhcnNlRXhwcmVzc2lvbicsIFtvXSkKCQkJfQoJCX07CgkJZih0cmVlKQoJfQ==",
  function (_self) {
    let _tree = _splParseTree_1(_self);
    let _f_1 = function (_e) {
      let _o = _first_1(_e);
      let _p = _allButFirst_1(_e);
      return _caseOf_3(_o, [
        _hyphenMinusGreaterThanSign_2("Apply", function () {
          return _SymbolicExpression_2(
            _f_1(_at_2(_p, 1n)),
            _collect_2(_allButFirst_1(_p), _f_1),
          );
        }),
        _hyphenMinusGreaterThanSign_2("Arguments", function () {
          return _SymbolicExpression_2("𝓐", _collect_2(_p, _f_1));
        }),
        _hyphenMinusGreaterThanSign_2("Assignment", function () {
          return _SymbolicExpression_2("←", _collect_2(_p, _f_1));
        }),
        _hyphenMinusGreaterThanSign_2("Function", function () {
          return _SymbolicExpression_2("𝜆", _collect_2(_p, _f_1));
        }),
        _hyphenMinusGreaterThanSign_2("Identifier", function () {
          return _Symbol_1(_at_2(_p, 1n));
        }),
        _hyphenMinusGreaterThanSign_2("Integer", function () {
          return _parseIntegerLiteral_1(_at_2(_p, 1n));
        }),
        _hyphenMinusGreaterThanSign_2("Let", function () {
          return _SymbolicExpression_2("≔", _collect_2(_p, _f_1));
        }),
        _hyphenMinusGreaterThanSign_2("List", function () {
          return _SymbolicExpression_2("𝓛", _collect_2(_p, _f_1));
        }),
        _hyphenMinusGreaterThanSign_2("Operator", function () {
          return _Symbol_1(_at_2(_p, 1n));
        }),
        _hyphenMinusGreaterThanSign_2("Program", function () {
          return _SymbolicExpression_2("𝒫", _collect_2(_p, _f_1));
        }),
        _hyphenMinusGreaterThanSign_2("ReservedIdentifier", function () {
          return _caseOf_2(_at_2(_p, 1n), [
            _hyphenMinusGreaterThanSign_2("false", function () {
              return false;
            }),
            _hyphenMinusGreaterThanSign_2("nil", function () {
              return null;
            }),
            _hyphenMinusGreaterThanSign_2("true", function () {
              return true;
            }),
          ]);
        }),
        _hyphenMinusGreaterThanSign_2("Float", function () {
          return _parseFloat_1(_at_2(_p, 1n));
        }),
        _hyphenMinusGreaterThanSign_2("SmallInteger", function () {
          return _parseSmallInteger_2(_at_2(_p, 1n), 10n);
        }),
        _hyphenMinusGreaterThanSign_2("Statements", function () {
          return _collect_2(_p, _f_1);
        }),
      ], function () {
        return _error_3(_self, "String>>splParseExpression", [_o]);
      });
    };
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_tree);
  },
], [
  ["splParseTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBzbC5yZXdyaXRlU2xUb0FzdChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sl.rewriteSlToAst(p1);
  },
], [
  ["splPunctuationTokenName"],
  ["self", "table"],
  "eyA6c2VsZiA6dGFibGUgfAoJCXNlbGYuY2hhcmFjdGVycy5jb2xsZWN0IHsgOmxldHRlciB8CgkJCXRhYmxlW2xldHRlcl0KCQl9LmNhbWVsQ2FzZS5zdHJpbmdDYXRlbmF0ZQoJfQ==",
  function (_self, _table) {
    return _stringCatenate_1(
      _camelCase_1(_collect_2(_characters_1(_self), function (_letter) {
        return _at_2(_table, _letter);
      })),
    );
  },
], [
  ["splPunctuationTokenName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcGxQdW5jdHVhdGlvblRva2VuTmFtZSgKCQkJc3lzdGVtLnNwbFB1bmN0dWF0aW9uQ2hhcmFjdGVyTmFtZVRhYmxlCgkJKQoJfQ==",
  function (_self) {
    return _splPunctuationTokenName_2(
      _self,
      _splPunctuationCharacterNameTable_1(_system),
    );
  },
], [
  ["splSimplify"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2wucmV3cml0ZVNsVG9Db3JlKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return sl.rewriteSlToCore(p1);
  },
]]);
