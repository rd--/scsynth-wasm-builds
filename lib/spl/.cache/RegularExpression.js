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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["exec"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZEV4ZWMoYVN0cmluZykKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    _assertIsString_1(_aString);
    return _uncheckedExec_2(_self, _aString);
  }, ["self", "aString"]),
], [
  ["execIndices"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZEV4ZWNJbmRpY2VzKGFTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    _assertIsString_1(_aString);
    return _uncheckedExecIndices_2(_self, _aString);
  }, ["self", "aString"]),
], [
  ["flags"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5mbGFncwoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.flags,
    );
  }, ["self"]),
], [
  ["hasIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJX3NlbGYuaGFzSW5kaWNlcwoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      _self.hasIndices,
    );
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1JlZ3VsYXJFeHByZXNzaW9uICYgewoJCQlhRnVuY3Rpb24oc2VsZi5zb3VyY2UsIGFuT2JqZWN0LnNvdXJjZSkgJiB7CgkJCQlhRnVuY3Rpb24oc2VsZi5mbGFncywgYW5PYmplY3QuZmxhZ3MpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isRegularExpression_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _aFunction_2(_source_1(_self), _source_1(_anObject)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_flags_1(_self), _flags_1(_anObject));
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isGlobal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJX3NlbGYuZ2xvYmFsCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      _self.global,
    );
  }, ["self"]),
], [
  ["isRegularExpression"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["lastIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJX3NlbGYubGFzdEluZGV4CgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.integer(
      _self.lastIndex,
    );
  }, ["self"]),
], [
  ["match"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5leGVjKGFTdHJpbmcpWydtYXRjaCddCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _at_2(_exec_2(_self, _aString), "match");
  }, ["self", "aString"]),
], [
  ["matchAll"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZE1hdGNoQWxsKGFTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    _assertIsString_1(_aString);
    return _uncheckedMatchAll_2(_self, _aString);
  }, ["self", "aString"]),
], [
  ["matchesString"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5tYXRjaChhU3RyaW5nKSA9IGFTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _equalsSign_2(_match_2(_self, _aString), _aString);
  }, ["self", "aString"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydmbGFncycsICdpc0dsb2JhbCcsICdoYXNJbmRpY2VzJywgJ3NvdXJjZSddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["flags", "isGlobal", "hasIndices", "source"];
  }, ["self"]),
], [
  ["replaceAllModifying"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCWFTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi51bmNoZWNrZWRSZXBsYWNlQWxsV2l0aChhU3RyaW5nKSB7IDptYXRjaCA6b2Zmc2V0IDpzdHJpbmcgfAoJCQlhRnVuY3Rpb24obWF0Y2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    ); /* Statements */
    _assertIsString_1(_aString);
    return _uncheckedReplaceAllWith_3(
      _self,
      _aString,
      sl.annotateFunction(function (_match, _offset, _string) {
        /* Statements */
        return _aFunction_1(_match);
      }, ["match", "offset", "string"]),
    );
  }, ["self", "aString", "aFunction/1"]),
], [
  ["replaceAllWith"],
  ["self", "aString", "replacementString"],
  "eyA6c2VsZiA6YVN0cmluZyA6cmVwbGFjZW1lbnRTdHJpbmcgfAoJCWFTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJcmVwbGFjZW1lbnRTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi51bmNoZWNrZWRSZXBsYWNlQWxsV2l0aChhU3RyaW5nLCByZXBsYWNlbWVudFN0cmluZykKCX0=",
  sl.annotateFunction(function (_self, _aString, _replacementString) {
    /* Statements */
    _assertIsString_1(_aString);
    _assertIsString_1(_replacementString);
    return _uncheckedReplaceAllWith_3(_self, _aString, _replacementString);
  }, ["self", "aString", "replacementString"]),
], [
  ["replaceModifying"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCWFTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi51bmNoZWNrZWRSZXBsYWNlV2l0aChhU3RyaW5nKSB7IDptYXRjaCA6b2Zmc2V0IDpzdHJpbmcgfAoJCQlhRnVuY3Rpb24obWF0Y2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    ); /* Statements */
    _assertIsString_1(_aString);
    return _uncheckedReplaceWith_3(
      _self,
      _aString,
      sl.annotateFunction(function (_match, _offset, _string) {
        /* Statements */
        return _aFunction_1(_match);
      }, ["match", "offset", "string"]),
    );
  }, ["self", "aString", "aFunction/1"]),
], [
  ["replaceWith"],
  ["self", "aString", "replacementString"],
  "eyA6c2VsZiA6YVN0cmluZyA6cmVwbGFjZW1lbnRTdHJpbmcgfAoJCWFTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJcmVwbGFjZW1lbnRTdHJpbmcuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi51bmNoZWNrZWRSZXBsYWNlV2l0aChhU3RyaW5nLCByZXBsYWNlbWVudFN0cmluZykKCX0=",
  sl.annotateFunction(function (_self, _aString, _replacementString) {
    /* Statements */
    _assertIsString_1(_aString);
    _assertIsString_1(_replacementString);
    return _uncheckedReplaceWith_3(_self, _aString, _replacementString);
  }, ["self", "aString", "replacementString"]),
], [
  ["search"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZFNlYXJjaChhU3RyaW5nKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    _assertIsString_1(_aString);
    return _uncheckedSearch_2(_self, _aString);
  }, ["self", "aString"]),
], [
  ["source"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5zb3VyY2UKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.source,
    );
  }, ["self"]),
], [
  ["split"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZFNwbGl0KGFTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    _assertIsString_1(_aString);
    return _uncheckedSplit_2(_self, _aString);
  }, ["self", "aString"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlgUmVndWxhckV4cHJlc3Npb24oJyR7X3NlbGYuc291cmNlfScsICcke19zZWxmLmZsYWdzfScpYAoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      `RegularExpression('${_self.source}', '${_self.flags}')`,
    );
  }, ["self"]),
], [
  ["stringLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi50b1N0cmluZygpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.toString(),
    );
  }, ["self"]),
], [
  ["uncheckedExec"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQljb25zdCByZXN1bHQgPSBfc2VsZi5leGVjKF9hU3RyaW5nKTsKCQlyZXR1cm4gc2wucmVjb3JkKAoJCQl7CgkJCQltYXRjaDogcmVzdWx0ID8gc2wuc3RyaW5nKHJlc3VsdFswXSkgOiBzbC5uaWwobnVsbCkKCQkJfQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    const result = _self.exec(_aString);
    return sl.record(
      {
        match: result ? sl.string(result[0]) : sl.nil(null),
      },
    );
  }, ["self", "aString"]),
], [
  ["uncheckedExecIndices"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQljb25zdCByZXN1bHQgPSBfc2VsZi5leGVjKF9hU3RyaW5nKTsKCQlyZXR1cm4gc2wucmVjb3JkKAoJCQl7CgkJCQltYXRjaDogKAoJCQkJCXJlc3VsdAoJCQkJCT8gc2wuc3RyaW5nKHJlc3VsdFswXSkKCQkJCQk6IHNsLm5pbChudWxsKQoJCQkJKSwKCQkJCWluZGljZXM6ICgKCQkJCQlyZXN1bHQKCQkJCQk/IHNsLmludGVnZXJMaXN0KAoJCQkJCQlbCgkJCQkJCQlyZXN1bHQuaW5kaWNlc1swLjBdWzAuMF0gKyAxLjAsCgkJCQkJCQlyZXN1bHQuaW5kaWNlc1swLjBdWzEuMF0KCQkJCQkJXQoJCQkJCSkKCQkJCQk6IHNsLm5pbChudWxsKQoJCQkJKQoJCQl9CgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    const result = _self.exec(_aString);
    return sl.record(
      {
        match: result ? sl.string(result[0]) : sl.nil(null),
        indices: result
          ? sl.integerList(
            [
              result.indices[0.0][0.0] + 1.0,
              result.indices[0.0][1.0],
            ],
          )
          : sl.nil(null),
      },
    );
  }, ["self", "aString"]),
], [
  ["uncheckedMatchAll"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nTGlzdCgKCQkJWy4uLl9hU3RyaW5nLm1hdGNoQWxsKF9zZWxmKV0ubWFwKAoJCQkJZnVuY3Rpb24oZWFjaCkgewoJCQkJCXJldHVybiBlYWNoWzBdCgkJCQl9CgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return sl.stringList(
      [..._aString.matchAll(_self)].map(
        function (each) {
          return each[0];
        },
      ),
    );
  }, ["self", "aString"]),
], [
  ["uncheckedReplaceAllWith"],
  ["self", "aString", "replacementString"],
  "eyA6c2VsZiA6YVN0cmluZyA6cmVwbGFjZW1lbnRTdHJpbmcgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLnN0cmluZygKCQkJX2FTdHJpbmcucmVwbGFjZUFsbChfc2VsZiwgX3JlcGxhY2VtZW50U3RyaW5nKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aString, _replacementString) {
    /* Primitive */
    return sl.string(
      _aString.replaceAll(_self, _replacementString),
    );
  }, ["self", "aString", "replacementString"]),
], [
  ["uncheckedReplaceWith"],
  ["self", "aString", "replacementString"],
  "eyA6c2VsZiA6YVN0cmluZyA6cmVwbGFjZW1lbnRTdHJpbmcgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLnN0cmluZygKCQkJX2FTdHJpbmcucmVwbGFjZShfc2VsZiwgX3JlcGxhY2VtZW50U3RyaW5nKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aString, _replacementString) {
    /* Primitive */
    return sl.string(
      _aString.replace(_self, _replacementString),
    );
  }, ["self", "aString", "replacementString"]),
], [
  ["uncheckedSearch"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJX3NlbGYudGVzdChfYVN0cmluZykKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return sl.boolean(
      _self.test(_aString),
    );
  }, ["self", "aString"]),
], [
  ["uncheckedSplit"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nTGlzdCgKCQkJX2FTdHJpbmcuc3BsaXQoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return sl.stringList(
      _aString.split(_self),
    );
  }, ["self", "aString"]),
]]);
_declareMethodList_3(["String"], "RegularExpression", [[
  ["RegularExpression"],
  ["self", "flags"],
  "eyA6c2VsZiA6ZmxhZ3MgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBSZWdFeHAoX3NlbGYsIF9mbGFncyk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _flags) {
    /* Primitive */
    return new RegExp(_self, _flags);
  }, ["self", "flags"]),
], [
  ["RegularExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFJlZ0V4cChfc2VsZiwgJ2QnKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new RegExp(_self, "d");
  }, ["self"]),
], [
  ["allRegularExpressionMatches"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLm1hdGNoQWxsKHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _regexp) {
    /* Statements */
    return _matchAll_2(_RegularExpression_1(_regexp), _self);
  }, ["self", "regexp"]),
], [
  ["camelCaseToWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXBsYWNlUmVndWxhckV4cHJlc3Npb24oCgkJCVJlZ3VsYXJFeHByZXNzaW9uKCcoW0EtWl0pJywgJ2cnKSwKCQkJJyAkMScKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _replaceRegularExpression_3(
      _self,
      _RegularExpression_2("([A-Z])", "g"),
      " $1",
    );
  }, ["self"]),
], [
  ["escapeForRegularExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gUmVnRXhwLmVzY2FwZShzZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return RegExp.escape(self);
  }, ["self"]),
], [
  ["isAllDigits"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5IHwgewoJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbignXlswLTldKyQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _matchesRegularExpression_2(_self, "^[0-9]+$");
      }, []),
    );
  }, ["self"]),
], [
  ["isBase16String"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC05QS1GXSskJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(_self, "^[0-9A-F]+$");
  }, ["self"]),
], [
  ["isBase64String"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC05QS1aYS16Ky9dKyQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(_self, "^[0-9A-Za-z+/]+$");
  }, ["self"]),
], [
  ["isBitString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMDFdKyQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(_self, "^[01]+$");
  }, ["self"]),
], [
  ["isDecimalIntegerString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKyQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(_self, "^[-+]?[0-9]+$");
  }, ["self"]),
], [
  ["isDecimalNumeralString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKyhbLl1bMC05XSspPyQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(_self, "^[-+]?[0-9]+([.][0-9]+)?$");
  }, ["self"]),
], [
  ["isFloatString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKyhbLl1bMC05XSspPyhbZUVdWystXT9bMC05XSspPyQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(
      _self,
      "^[-+]?[0-9]+([.][0-9]+)?([eE][+-]?[0-9]+)?$",
    );
  }, ["self"]),
], [
  ["isScientificNotationString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKyhbLl1bMC05XSspP1tlRV1bKy1dP1swLTldKyQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(
      _self,
      "^[-+]?[0-9]+([.][0-9]+)?[eE][+-]?[0-9]+$",
    );
  }, ["self"]),
], [
  ["isUnsignedDecimalIntegerString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC05XSskJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(_self, "^[0-9]+$");
  }, ["self"]),
], [
  ["matchRegularExpression"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLm1hdGNoKHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _regexp) {
    /* Statements */
    return _match_2(_RegularExpression_1(_regexp), _self);
  }, ["self", "regexp"]),
], [
  ["matchesRegularExpression"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLm1hdGNoZXNTdHJpbmcoc2VsZikKCX0=",
  sl.annotateFunction(function (_self, _regexp) {
    /* Statements */
    return _matchesString_2(_RegularExpression_1(_regexp), _self);
  }, ["self", "regexp"]),
], [
  ["pascalCaseToWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYW1lbENhc2VUb1dvcmRzLmFsbEJ1dEZpcnN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allButFirst_1(_camelCaseToWords_1(_self));
  }, ["self"]),
], [
  ["replaceAllRegularExpression"],
  ["self", "regExpToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6cmVnRXhwVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdFeHBUb0ZpbmQpLnJlcGxhY2VBbGxXaXRoKHNlbGYsIHN0cmluZ1RvUmVwbGFjZVdpdGgpCgl9",
  sl.annotateFunction(function (_self, _regExpToFind, _stringToReplaceWith) {
    /* Statements */
    return _replaceAllWith_3(
      _RegularExpression_1(_regExpToFind),
      _self,
      _stringToReplaceWith,
    );
  }, ["self", "regExpToFind", "stringToReplaceWith"]),
], [
  ["replaceMultipleStrings"],
  ["aString", "aRecord"],
  "eyA6YVN0cmluZyA6YVJlY29yZCB8CgkJPHByaW1pdGl2ZToKCQlsZXQgayA9IE9iamVjdC5rZXlzKF9hUmVjb3JkKS5tYXAoeCA9PiBSZWdFeHAuZXNjYXBlKHgpKTsKCQlsZXQgciA9IG5ldyBSZWdFeHAoay5qb2luKCd8JyksICdnJyk7CgkJcmV0dXJuIHNsLnN0cmluZygKCQkJX2FTdHJpbmcucmVwbGFjZSgKCQkJCXIsCgkJCQlmdW5jdGlvbihtYXRjaGVkKSB7CgkJCQkJcmV0dXJuIF9hUmVjb3JkW21hdGNoZWRdOwoJCQkJfQoJCQkpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_aString, _aRecord) {
    /* Primitive */
    let k = Object.keys(_aRecord).map((x) => RegExp.escape(x));
    let r = new RegExp(k.join("|"), "g");
    return sl.string(
      _aString.replace(
        r,
        function (matched) {
          return _aRecord[matched];
        },
      ),
    );
  }, ["aString", "aRecord"]),
], [
  ["replaceRegularExpression"],
  ["self", "regExpToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6cmVnRXhwVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdFeHBUb0ZpbmQpLnJlcGxhY2VXaXRoKHNlbGYsIHN0cmluZ1RvUmVwbGFjZVdpdGgpCgl9",
  sl.annotateFunction(function (_self, _regExpToFind, _stringToReplaceWith) {
    /* Statements */
    return _replaceWith_3(
      _RegularExpression_1(_regExpToFind),
      _self,
      _stringToReplaceWith,
    );
  }, ["self", "regExpToFind", "stringToReplaceWith"]),
], [
  ["searchRegularExpression"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLnNlYXJjaChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _regexp) {
    /* Statements */
    return _search_2(_RegularExpression_1(_regexp), _self);
  }, ["self", "regexp"]),
], [
  ["stringDelete"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5zdHJpbmdSZXBsYWNlKG9wZXJhbmQgLT4gJycpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _stringReplace_2(_self, _hyphenMinusGreaterThanSign_2(_operand, ""));
  }, ["self", "operand"]),
], [
  ["stringReplace"],
  ["s", "r"],
  "eyA6cyA6ciB8CgkJci5pc0xpc3QuaWYgewoJCQlzLnJlcGxhY2VNdWx0aXBsZVN0cmluZ3Moci5SZWNvcmQpCgkJfSB7CgkJCWxldCBhID0gci5rZXk7CgkJCWxldCBiID0gci52YWx1ZTsKCQkJYS5pc1N0cmluZy5pZiB7CgkJCQlzLnJlcGxhY2VTdHJpbmdBbGwoci5rZXksIHIudmFsdWUpCgkJCX0gewoJCQkJYS5pc1JlZ3VsYXJFeHByZXNzaW9uLmlmIHsKCQkJCQlhLnJlcGxhY2VBbGxXaXRoKHMsIGIpCgkJCQl9IHsKCQkJCQlzLmVycm9yKCdTdHJpbmc+PnN0cmluZ1JlcGxhY2UnKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_s, _r) {
    /* Statements */
    return _if_3(
      _isList_1(_r),
      sl.annotateFunction(function () {
        /* Statements */
        return _replaceMultipleStrings_2(_s, _Record_1(_r));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _key_1(_r);
        let _b = _value_1(_r);
        return _if_3(
          _isString_1(_a),
          sl.annotateFunction(function () {
            /* Statements */
            return _replaceStringAll_3(_s, _key_1(_r), _value_1(_r));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isRegularExpression_1(_a),
              sl.annotateFunction(function () {
                /* Statements */
                return _replaceAllWith_3(_a, _s, _b);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_s, "String>>stringReplace");
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["s", "r"]),
], [
  ["stringSplitRegularExpression"],
  ["self", "regexp"],
  "eyA6c2VsZiA6cmVnZXhwIHwKCQlSZWd1bGFyRXhwcmVzc2lvbihyZWdleHApLnNwbGl0KHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _regexp) {
    /* Statements */
    return _split_2(_RegularExpression_1(_regexp), _self);
  }, ["self", "regexp"]),
], [
  ["wordAtIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuaW5jbHVkZXNJbmRleChpbmRleCkuaWYgewoJCQlsZXQgYmVmb3JlID0gKGluZGV4ID0gMSkuaWYgewoJCQkJJycKCQkJfSB7CgkJCQlzZWxmCgkJCQkuY29weUZyb21UbygxLCBpbmRleCAtIDEpCgkJCQkubWF0Y2hSZWd1bGFyRXhwcmVzc2lvbignW2EtekEtWjAtOS1fXSskJykKCQkJCS5pZk5pbCB7ICcnIH0KCQkJfTsKCQkJbGV0IGFmdGVyID0gKAoJCQkJc2VsZgoJCQkJLmNvcHlGcm9tVG8oaW5kZXgsIHNlbGYuc2l6ZSkKCQkJCS5tYXRjaFJlZ3VsYXJFeHByZXNzaW9uKCdeW2EtekEtWjAtOS1fXSsnKQoJCQkJLmlmTmlsIHsgJycgfQoJCQkpOwoJCQliZWZvcmUgKysgYWZ0ZXIKCQl9IHsKCQkJc2VsZi5lcnJvcignd29yZEF0SW5kZXg6IGludmFsaWQgaW5kZXgnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        let _before = _if_3(
          _equalsSign_2(_index, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return "";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifNil_2(
              _matchRegularExpression_2(
                _copyFromTo_3(_self, 1n, _hyphenMinus_2(_index, 1n)),
                "[a-zA-Z0-9-_]+$",
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return "";
              }, []),
            );
          }, []),
        );
        let _after = _ifNil_2(
          _matchRegularExpression_2(
            _copyFromTo_3(_self, _index, _size_1(_self)),
            "^[a-zA-Z0-9-_]+",
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return "";
          }, []),
        );
        return _plusSignPlusSign_2(_before, _after);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "wordAtIndex: invalid index");
      }, []),
    );
  }, ["self", "index"]),
], [
  ["wordCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53b3Jkcy5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_words_1(_self));
  }, ["self"]),
], [
  ["wordCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJTXVsdGlzZXQoc2VsZi53b3JkcywgPT0pLnNvcnRlZENvdW50cy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnZhbHVlIC0+IGVhY2gua2V5CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _sortedCounts_1(_Multiset_2(_words_1(_self), _equalsSignEqualsSign_2)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2(_value_1(_each), _key_1(_each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["words"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRyaW1tZWQgPSBzZWxmLnRyaW07CgkJdHJpbW1lZC5pc0VtcHR5LmlmIHsKCQkJW10KCQl9IHsKCQkJdHJpbW1lZC5zdHJpbmdTcGxpdFJlZ3VsYXJFeHByZXNzaW9uKCdcXHMrJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _trimmed = _trim_1(_self);
    return _if_3(
      _isEmpty_1(_trimmed),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _stringSplitRegularExpression_2(_trimmed, "\\s+");
      }, []),
    );
  }, ["self"]),
], [
  ["wordsBy"],
  ["self", "separators"],
  "eyA6c2VsZiA6c2VwYXJhdG9ycyB8CgkJc2VsZi5zdHJpbmdTcGxpdFJlZ3VsYXJFeHByZXNzaW9uKAoJCQlzZXBhcmF0b3JzLmNoYXJhY3RlcnMuc3RyaW5nSW50ZXJjYWxhdGUoJ3wnKQoJCSkucmVqZWN0KGlzRW1wdHkvMSkKCX0=",
  sl.annotateFunction(function (_self, _separators) {
    /* Statements */
    return _reject_2(
      _stringSplitRegularExpression_2(
        _self,
        _stringIntercalate_2(_characters_1(_separators), "|"),
      ),
      _isEmpty_1,
    );
  }, ["self", "separators"]),
]]);
_declareMethodList_3(["List"], "RegularExpression", [[
  ["stringReplace"],
  ["s", "r"],
  "eyA6cyA6ciB8CgkJcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnN0cmluZ1JlcGxhY2UocikKCQl9Cgl9",
  sl.annotateFunction(function (_s, _r) {
    /* Statements */
    return _collect_2(
      _s,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _stringReplace_2(_each, _r);
      }, ["each"]),
    );
  }, ["s", "r"]),
]]);
