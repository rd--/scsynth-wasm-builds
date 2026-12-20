_declareType_6(
  "RegExp",
  true,
  "RegularExpression",
  ["@Object", "@Store", "@Equal"],
  [],
  null,
);
_declareMethodList_3(["RegExp"], "RegularExpression", [[
  ["RegularExpression", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["exec"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZEV4ZWMoYVN0cmluZykKCX0=",
  function (_self, _aString) {
    _assertIsString_1(_aString);
    return _uncheckedExec_2(_self, _aString);
  },
], [
  ["execIndices"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZEV4ZWNJbmRpY2VzKGFTdHJpbmcpCgl9",
  function (_self, _aString) {
    _assertIsString_1(_aString);
    return _uncheckedExecIndices_2(_self, _aString);
  },
], [
  ["flags"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5mbGFnczsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.flags;
  },
], [
  ["hasIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuaGFzSW5kaWNlczsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.hasIndices;
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1JlZ3VsYXJFeHByZXNzaW9uICYgewoJCQlhRnVuY3Rpb24oc2VsZi5zb3VyY2UsIGFuT2JqZWN0LnNvdXJjZSkgJiB7CgkJCQlhRnVuY3Rpb24oc2VsZi5mbGFncywgYW5PYmplY3QuZmxhZ3MpCgkJCX0KCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isRegularExpression_1(_anObject), function () {
      return _ampersand_2(
        _aFunction_2(_source_1(_self), _source_1(_anObject)),
        function () {
          return _aFunction_2(_flags_1(_self), _flags_1(_anObject));
        },
      );
    });
  },
], [
  ["isGlobal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuZ2xvYmFsOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.global;
  },
], [
  ["isRegularExpression"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["lastIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQmlnSW50KHAxLmxhc3RJbmRleCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.lastIndex);
  },
], [
  ["match"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5leGVjKGFTdHJpbmcpWydtYXRjaCddCgl9",
  function (_self, _aString) {
    return _at_2(_exec_2(_self, _aString), "match");
  },
], [
  ["matchAll"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZE1hdGNoQWxsKGFTdHJpbmcpCgl9",
  function (_self, _aString) {
    _assertIsString_1(_aString);
    return _uncheckedMatchAll_2(_self, _aString);
  },
], [
  ["matchesString"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5tYXRjaChhU3RyaW5nKSA9IGFTdHJpbmcKCX0=",
  function (_self, _aString) {
    return _equalsSign_2(_match_2(_self, _aString), _aString);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydmbGFncycsICdpc0dsb2JhbCcsICdoYXNJbmRpY2VzJywgJ3NvdXJjZSddCgl9",
  function (_self) {
    return ["flags", "isGlobal", "hasIndices", "source"];
  },
], [
  ["replaceAllModifying"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCWFTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi51bmNoZWNrZWRSZXBsYWNlQWxsV2l0aChhU3RyaW5nKSB7IDptYXRjaCA6b2Zmc2V0IDpzdHJpbmcgfAoJCQlhRnVuY3Rpb24obWF0Y2gpCgkJfQoJfQ==",
  function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    );

    _assertIsString_1(_aString);
    return _uncheckedReplaceAllWith_3(
      _self,
      _aString,
      function (_match, _offset, _string) {
        return _aFunction_1(_match);
      },
    );
  },
], [
  ["replaceAllWith"],
  ["self", "aString", "replacementString"],
  "eyA6c2VsZiA6YVN0cmluZyA6cmVwbGFjZW1lbnRTdHJpbmcgfAoJCWFTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJcmVwbGFjZW1lbnRTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi51bmNoZWNrZWRSZXBsYWNlQWxsV2l0aChhU3RyaW5nLCByZXBsYWNlbWVudFN0cmluZykKCX0=",
  function (_self, _aString, _replacementString) {
    _assertIsString_1(_aString);
    _assertIsString_1(_replacementString);
    return _uncheckedReplaceAllWith_3(_self, _aString, _replacementString);
  },
], [
  ["replaceModifying"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCWFTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi51bmNoZWNrZWRSZXBsYWNlV2l0aChhU3RyaW5nKSB7IDptYXRjaCA6b2Zmc2V0IDpzdHJpbmcgfAoJCQlhRnVuY3Rpb24obWF0Y2gpCgkJfQoJfQ==",
  function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    );

    _assertIsString_1(_aString);
    return _uncheckedReplaceWith_3(
      _self,
      _aString,
      function (_match, _offset, _string) {
        return _aFunction_1(_match);
      },
    );
  },
], [
  ["replaceWith"],
  ["self", "aString", "replacementString"],
  "eyA6c2VsZiA6YVN0cmluZyA6cmVwbGFjZW1lbnRTdHJpbmcgfAoJCWFTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJcmVwbGFjZW1lbnRTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi51bmNoZWNrZWRSZXBsYWNlV2l0aChhU3RyaW5nLCByZXBsYWNlbWVudFN0cmluZykKCX0=",
  function (_self, _aString, _replacementString) {
    _assertIsString_1(_aString);
    _assertIsString_1(_replacementString);
    return _uncheckedReplaceWith_3(_self, _aString, _replacementString);
  },
], [
  ["search"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZFNlYXJjaChhU3RyaW5nKQoJfQ==",
  function (_self, _aString) {
    _assertIsString_1(_aString);
    return _uncheckedSearch_2(_self, _aString);
  },
], [
  ["source"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5zb3VyY2U7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.source;
  },
], [
  ["split"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZFNwbGl0KGFTdHJpbmcpCgl9",
  function (_self, _aString) {
    _assertIsString_1(_aString);
    return _uncheckedSplit_2(_self, _aString);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBgUmVndWxhckV4cHJlc3Npb24oJyR7cDEuc291cmNlfScsICcke3AxLmZsYWdzfScpYDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return `RegularExpression('${p1.source}', '${p1.flags}')`;
  },
], [
  ["stringLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS50b1N0cmluZygpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.toString();
  },
], [
  ["uncheckedExec"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBSZWNvcmQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FTdHJpbmc7CgkJY29uc3QgciA9IHAxLmV4ZWMocDIpOwoJCXJldHVybiB7CgkJCW1hdGNoOiAociA/IHJbMF0gOiBudWxsKQoJCX07CgkJPgoJfQ==",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    const r = p1.exec(p2);
    return {
      match: r ? r[0] : null,
    };
  },
], [
  ["uncheckedExecIndices"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBSZWNvcmQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FTdHJpbmc7CgkJY29uc3QgciA9IHAxLmV4ZWMocDIpOwoJCXJldHVybiB7CgkJCW1hdGNoOiAoCgkJCQlyCgkJCQk/IHJbMF0KCQkJCTogbnVsbAoJCQkpLAoJCQlpbmRpY2VzOiAoCgkJCQlyCgkJCQk/IFsKCQkJCQlCaWdJbnQoci5pbmRpY2VzWzAuMF1bMC4wXSArIDEuMCksCgkJCQkJQmlnSW50KHIuaW5kaWNlc1swLjBdWzEuMF0pCgkJCQldCgkJCQk6IG51bGwKCQkJKQoJCX07CgkJPgoJfQ==",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    const r = p1.exec(p2);
    return {
      match: r ? r[0] : null,
      indices: r
        ? [
          BigInt(r.indices[0.0][0.0] + 1.0),
          BigInt(r.indices[0.0][1.0]),
        ]
        : null,
    };
  },
], [
  ["uncheckedMatchAll"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uKSAtPiBTdHJpbmdbXSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYVN0cmluZzsKCQlyZXR1cm4gWy4uLnAyLm1hdGNoQWxsKHAxKV0ubWFwKAoJCQlmdW5jdGlvbihlYWNoKSB7CgkJCQlyZXR1cm4gZWFjaFswXQoJCQl9CgkJKTsKCQk+Cgl9",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    return [...p2.matchAll(p1)].map(
      function (each) {
        return each[0];
      },
    );
  },
], [
  ["uncheckedReplaceAllWith"],
  ["self", "aString", "replacementString"],
  "eyA6c2VsZiA6YVN0cmluZyA6cmVwbGFjZW1lbnRTdHJpbmcgfAoJCTxwcmltaXRpdmU6CS8qIChSZWd1bGFyRXhwcmVzc2lvbiwgU3RyaW5nLCBTdHJpbmcpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYVN0cmluZzsKCQljb25zdCBwMyA9IF9yZXBsYWNlbWVudFN0cmluZzsKCQlyZXR1cm4gcDIucmVwbGFjZUFsbChwMSwgcDMpOwoJCT4KCX0=",
  function (_self, _aString, _replacementString) {
    const p1 = _self;
    const p2 = _aString;
    const p3 = _replacementString;
    return p2.replaceAll(p1, p3);
  },
], [
  ["uncheckedReplaceWith"],
  ["self", "aString", "replacementString"],
  "eyA6c2VsZiA6YVN0cmluZyA6cmVwbGFjZW1lbnRTdHJpbmcgfAoJCTxwcmltaXRpdmU6CS8qIChSZWd1bGFyRXhwcmVzc2lvbiwgU3RyaW5nLCBTdHJpbmcpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYVN0cmluZzsKCQljb25zdCBwMyA9IF9yZXBsYWNlbWVudFN0cmluZzsKCQlyZXR1cm4gcDIucmVwbGFjZShwMSwgcDMpOwoJCT4KCX0=",
  function (_self, _aString, _replacementString) {
    const p1 = _self;
    const p2 = _aString;
    const p3 = _replacementString;
    return p2.replace(p1, p3);
  },
], [
  ["uncheckedSearch"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uLCBTdHJpbmcpIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FTdHJpbmc7CgkJcmV0dXJuIHAxLnRlc3QocDIpOwoJCT4KCX0=",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    return p1.test(p2);
  },
], [
  ["uncheckedSplit"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFJlZ3VsYXJFeHByZXNzaW9uLCBTdHJpbmcpIC0+IFN0cmluZ1tdICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hU3RyaW5nOwoJCXJldHVybiBwMi5zcGxpdChwMSk7CgkJPgoJfQ==",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    return p2.split(p1);
  },
]]);
_declareMethodList_3(["String"], "RegularExpression", [[
  ["RegularExpression"],
  ["self", "flags"],
  "eyA6c2VsZiA6ZmxhZ3MgfAoJCTxwcmltaXRpdmU6CS8qIChTdHJpbmcsIFN0cmluZykgLT4gUmVndWxhckV4cHJlc3Npb24gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2ZsYWdzOwoJCXJldHVybiBuZXcgUmVnRXhwKHAxLCBwMik7CgkJPgoJfQ==",
  function (_self, _flags) {
    const p1 = _self;
    const p2 = _flags;
    return new RegExp(p1, p2);
  },
], [
  ["RegularExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5SZWd1bGFyRXhwcmVzc2lvbignZCcpCgl9",
  function (_self) {
    return _RegularExpression_2(_self, "d");
  },
], [
  ["allRegularExpressionMatches"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLm1hdGNoQWxsKHNlbGYpCgl9",
  function (_self, _regexp) {
    return _matchAll_2(_RegularExpression_1(_regexp), _self);
  },
], [
  ["camelCaseToWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXBsYWNlUmVndWxhckV4cHJlc3Npb24oCgkJCVJlZ3VsYXJFeHByZXNzaW9uKCcoW0EtWl0pJywgJ2cnKSwKCQkJJyAkMScKCQkpCgl9",
  function (_self) {
    return _replaceRegularExpression_3(
      _self,
      _RegularExpression_2("([A-Z])", "g"),
      " $1",
    );
  },
], [
  ["escapeForRegularExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gUmVnRXhwLmVzY2FwZShwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return RegExp.escape(p1);
  },
], [
  ["isAllDigits"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5IHwgewoJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbignXlswLTldKyQnKQoJCX0KCX0=",
  function (_self) {
    return _verticalLine_2(_isEmpty_1(_self), function () {
      return _matchesRegularExpression_2(_self, "^[0-9]+$");
    });
  },
], [
  ["isBase16String"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC05QS1GXSskJykKCX0=",
  function (_self) {
    return _matchesRegularExpression_2(_self, "^[0-9A-F]+$");
  },
], [
  ["isBase64String"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC05QS1aYS16Ky9dKyQnKQoJfQ==",
  function (_self) {
    return _matchesRegularExpression_2(_self, "^[0-9A-Za-z+/]+$");
  },
], [
  ["isBitString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMDFdKyQnKQoJfQ==",
  function (_self) {
    return _matchesRegularExpression_2(_self, "^[01]+$");
  },
], [
  ["isDecimalIntegerString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKyQnKQoJfQ==",
  function (_self) {
    return _matchesRegularExpression_2(_self, "^[-+]?[0-9]+$");
  },
], [
  ["isDecimalNumeralString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKyhbLl1bMC05XSspPyQnKQoJfQ==",
  function (_self) {
    return _matchesRegularExpression_2(_self, "^[-+]?[0-9]+([.][0-9]+)?$");
  },
], [
  ["isFloatString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKyhbLl1bMC05XSspPyhbZUVdWystXT9bMC05XSspPyQnKQoJfQ==",
  function (_self) {
    return _matchesRegularExpression_2(
      _self,
      "^[-+]?[0-9]+([.][0-9]+)?([eE][+-]?[0-9]+)?$",
    );
  },
], [
  ["isScientificNotationString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKyhbLl1bMC05XSspP1tlRV1bKy1dP1swLTldKyQnKQoJfQ==",
  function (_self) {
    return _matchesRegularExpression_2(
      _self,
      "^[-+]?[0-9]+([.][0-9]+)?[eE][+-]?[0-9]+$",
    );
  },
], [
  ["isUnsignedDecimalIntegerString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC05XSskJykKCX0=",
  function (_self) {
    return _matchesRegularExpression_2(_self, "^[0-9]+$");
  },
], [
  ["matchRegularExpression"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLm1hdGNoKHNlbGYpCgl9",
  function (_self, _regexp) {
    return _match_2(_RegularExpression_1(_regexp), _self);
  },
], [
  ["matchesRegularExpression"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLm1hdGNoZXNTdHJpbmcoc2VsZikKCX0=",
  function (_self, _regexp) {
    return _matchesString_2(_RegularExpression_1(_regexp), _self);
  },
], [
  ["pascalCaseToWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYW1lbENhc2VUb1dvcmRzLmFsbEJ1dEZpcnN0Cgl9",
  function (_self) {
    return _allButFirst_1(_camelCaseToWords_1(_self));
  },
], [
  ["replaceAllRegularExpression"],
  ["self", "regExpToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6cmVnRXhwVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdFeHBUb0ZpbmQpLnJlcGxhY2VBbGxXaXRoKHNlbGYsIHN0cmluZ1RvUmVwbGFjZVdpdGgpCgl9",
  function (_self, _regExpToFind, _stringToReplaceWith) {
    return _replaceAllWith_3(
      _RegularExpression_1(_regExpToFind),
      _self,
      _stringToReplaceWith,
    );
  },
], [
  ["replaceMultipleStrings"],
  ["self", "aRecord"],
  "eyA6c2VsZiA6YVJlY29yZCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgUmVjb3JkKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FSZWNvcmQ7CgkJY29uc3QgYSA9IE9iamVjdC5rZXlzKHAyKS5tYXAoKHgpID0+IFJlZ0V4cC5lc2NhcGUoeCkpOwoJCWNvbnN0IGIgPSBuZXcgUmVnRXhwKGEuam9pbignfCcpLCAnZycpOwoJCXJldHVybiBwMS5yZXBsYWNlKAoJCQliLAoJCQlmdW5jdGlvbihtYXRjaGVkKSB7CgkJCQlyZXR1cm4gcDJbbWF0Y2hlZF07CgkJCX0KCQkpOwoJCT4KCX0=",
  function (_self, _aRecord) {
    const p1 = _self;
    const p2 = _aRecord;
    const a = Object.keys(p2).map((x) => RegExp.escape(x));
    const b = new RegExp(a.join("|"), "g");
    return p1.replace(
      b,
      function (matched) {
        return p2[matched];
      },
    );
  },
], [
  ["replaceRegularExpression"],
  ["self", "regExpToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6cmVnRXhwVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdFeHBUb0ZpbmQpLnJlcGxhY2VXaXRoKHNlbGYsIHN0cmluZ1RvUmVwbGFjZVdpdGgpCgl9",
  function (_self, _regExpToFind, _stringToReplaceWith) {
    return _replaceWith_3(
      _RegularExpression_1(_regExpToFind),
      _self,
      _stringToReplaceWith,
    );
  },
], [
  ["searchRegularExpression"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLnNlYXJjaChzZWxmKQoJfQ==",
  function (_self, _regexp) {
    return _search_2(_RegularExpression_1(_regexp), _self);
  },
], [
  ["stringDelete"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5zdHJpbmdSZXBsYWNlKG9wZXJhbmQgLT4gJycpCgl9",
  function (_self, _operand) {
    return _stringReplace_2(_self, _hyphenMinusGreaterThanSign_2(_operand, ""));
  },
], [
  ["stringReplace"],
  ["s", "r"],
  "eyA6cyA6ciB8CgkJci5pc0xpc3QuaWYgewoJCQlzLnJlcGxhY2VNdWx0aXBsZVN0cmluZ3Moci5SZWNvcmQpCgkJfSB7CgkJCWxldCBhID0gci5rZXk7CgkJCWxldCBiID0gci52YWx1ZTsKCQkJYS5pc1N0cmluZy5pZiB7CgkJCQlzLnJlcGxhY2VTdHJpbmdBbGwoci5rZXksIHIudmFsdWUpCgkJCX0gewoJCQkJYS5pc1JlZ3VsYXJFeHByZXNzaW9uLmlmIHsKCQkJCQlhLnJlcGxhY2VBbGxXaXRoKHMsIGIpCgkJCQl9IHsKCQkJCQlzLmVycm9yKCdTdHJpbmc+PnN0cmluZ1JlcGxhY2UnKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_s, _r) {
    return _if_3(_isList_1(_r), function () {
      return _replaceMultipleStrings_2(_s, _Record_1(_r));
    }, function () {
      let _a = _key_1(_r);
      let _b = _value_1(_r);
      return _if_3(_isString_1(_a), function () {
        return _replaceStringAll_3(_s, _key_1(_r), _value_1(_r));
      }, function () {
        return _if_3(_isRegularExpression_1(_a), function () {
          return _replaceAllWith_3(_a, _s, _b);
        }, function () {
          return _error_2(_s, "String>>stringReplace");
        });
      });
    });
  },
], [
  ["stringSplitRegularExpression"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLnNwbGl0KHNlbGYpCgl9",
  function (_self, _regexp) {
    return _split_2(_RegularExpression_1(_regexp), _self);
  },
], [
  ["wordAtIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuaW5jbHVkZXNJbmRleChpbmRleCkuaWYgewoJCQlsZXQgYmVmb3JlID0gKGluZGV4ID0gMSkuaWYgewoJCQkJJycKCQkJfSB7CgkJCQlzZWxmCgkJCQkuY29weUZyb21UbygxLCBpbmRleCAtIDEpCgkJCQkubWF0Y2hSZWd1bGFyRXhwcmVzc2lvbignW2EtekEtWjAtOS1fXSskJykKCQkJCS5pZk5pbCB7ICcnIH0KCQkJfTsKCQkJbGV0IGFmdGVyID0gKAoJCQkJc2VsZgoJCQkJLmNvcHlGcm9tVG8oaW5kZXgsIHNlbGYuc2l6ZSkKCQkJCS5tYXRjaFJlZ3VsYXJFeHByZXNzaW9uKCdeW2EtekEtWjAtOS1fXSsnKQoJCQkJLmlmTmlsIHsgJycgfQoJCQkpOwoJCQliZWZvcmUgKysgYWZ0ZXIKCQl9IHsKCQkJc2VsZi5lcnJvcignd29yZEF0SW5kZXg6IGludmFsaWQgaW5kZXgnKQoJCX0KCX0=",
  function (_self, _index) {
    return _if_3(_includesIndex_2(_self, _index), function () {
      let _before = _if_3(_equalsSign_2(_index, 1n), function () {
        return "";
      }, function () {
        return _ifNil_2(
          _matchRegularExpression_2(
            _copyFromTo_3(_self, 1n, _hyphenMinus_2(_index, 1n)),
            "[a-zA-Z0-9-_]+$",
          ),
          function () {
            return "";
          },
        );
      });
      let _after = _ifNil_2(
        _matchRegularExpression_2(
          _copyFromTo_3(_self, _index, _size_1(_self)),
          "^[a-zA-Z0-9-_]+",
        ),
        function () {
          return "";
        },
      );
      return _plusSignPlusSign_2(_before, _after);
    }, function () {
      return _error_2(_self, "wordAtIndex: invalid index");
    });
  },
], [
  ["wordCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53b3Jkcy5zaXplCgl9",
  function (_self) {
    return _size_1(_words_1(_self));
  },
], [
  ["wordCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJTXVsdGlzZXQoc2VsZi53b3JkcywgPT0pLnNvcnRlZENvdW50cy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnZhbHVlIC0+IGVhY2gua2V5CgkJfQoJfQ==",
  function (_self) {
    return _collect_2(
      _sortedCounts_1(_Multiset_2(_words_1(_self), _equalsSignEqualsSign_2)),
      function (_each) {
        return _hyphenMinusGreaterThanSign_2(_value_1(_each), _key_1(_each));
      },
    );
  },
], [
  ["words"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRyaW1tZWQgPSBzZWxmLnRyaW07CgkJdHJpbW1lZC5pc0VtcHR5LmlmIHsKCQkJW10KCQl9IHsKCQkJdHJpbW1lZC5zdHJpbmdTcGxpdFJlZ3VsYXJFeHByZXNzaW9uKCdcXHMrJykKCQl9Cgl9",
  function (_self) {
    let _trimmed = _trim_1(_self);
    return _if_3(_isEmpty_1(_trimmed), function () {
      return [];
    }, function () {
      return _stringSplitRegularExpression_2(_trimmed, "\\s+");
    });
  },
], [
  ["wordsBy"],
  ["self", "separators"],
  "eyA6c2VsZiA6c2VwYXJhdG9ycyB8CgkJc2VsZi5zdHJpbmdTcGxpdFJlZ3VsYXJFeHByZXNzaW9uKAoJCQlzZXBhcmF0b3JzLmNoYXJhY3RlcnMuc3RyaW5nSW50ZXJjYWxhdGUoJ3wnKQoJCSkucmVqZWN0KGlzRW1wdHkvMSkKCX0=",
  function (_self, _separators) {
    return _reject_2(
      _stringSplitRegularExpression_2(
        _self,
        _stringIntercalate_2(_characters_1(_separators), "|"),
      ),
      _isEmpty_1,
    );
  },
]]);
_declareMethodList_3(["List"], "RegularExpression", [[
  ["stringReplace"],
  ["s", "r"],
  "eyA6cyA6ciB8CgkJcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnN0cmluZ1JlcGxhY2UocikKCQl9Cgl9",
  function (_s, _r) {
    return _collect_2(_s, function (_each) {
      return _stringReplace_2(_each, _r);
    });
  },
]]);
