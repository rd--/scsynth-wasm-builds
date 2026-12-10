_declareTrait_2("@Cache", "Cache");
_declareMethodList_3(["@Cache"], "Cache", [[
  ["cache"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BDYWNoZT4+Y2FjaGUnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Cache>>cache");
  }, ["self"]),
], [
  ["cached"],
  ["self", "key", "constructor/0"],
  "eyA6c2VsZiA6a2V5IDpjb25zdHJ1Y3Rvci8wIHwKCQlzZWxmLmNhY2hlLmF0SWZBYnNlbnRQdXQhKGtleSwgY29uc3RydWN0b3IvMCkKCX0=",
  sl.annotateFunction(function (_self, _key, _constructor_0) {
    sl.splArityCheck(
      _constructor_0,
      0,
      "Function definition: _self, _key, _constructor_0",
    ); /* Statements */
    return _atIfAbsentPutInPlace_3(_cache_1(_self), _key, _constructor_0);
  }, ["self", "key", "constructor/0"]),
], [
  ["whenCached"],
  ["self", "key", "asyncConstructor/0"],
  "eyA6c2VsZiA6a2V5IDphc3luY0NvbnN0cnVjdG9yLzAgfAoJCXNlbGYuY2FjaGUuaW5jbHVkZXNJbmRleChrZXkpLmlmIHsKCQkJc2VsZi5jYWNoZVtrZXldCgkJfSB7CgkJCWFzeW5jQ29uc3RydWN0b3IoKS50aGVuIHsgOmFuc3dlciB8CgkJCQlzZWxmLmNhY2hlW2tleV0gOj0gYW5zd2VyOwoJCQkJYW5zd2VyCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _key, _asyncConstructor_0) {
    sl.splArityCheck(
      _asyncConstructor_0,
      0,
      "Function definition: _self, _key, _asyncConstructor_0",
    ); /* Statements */
    return _if_3(
      _includesIndex_2(_cache_1(_self), _key),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_cache_1(_self), _key);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _then_2(
          _asyncConstructor_0(),
          sl.annotateFunction(function (_answer) {
            /* Statements */
            _putInPlace_3(_cache_1(_self), _key, _answer);
            return _answer;
          }, ["answer"]),
        );
      }, []),
    );
  }, ["self", "key", "asyncConstructor/0"]),
]]);
_declareType_6("Cache", true, "Cache", ["@Object"], [], null);
_declareMethodList_3(["Cache"], "Cache", [[
  ["at"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLnNob3VsZE5vdEltcGxlbWVudCgnYXQ6IHNlZSBhdElmUHJlc2VudElmQWJzZW50JykKCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _shouldNotImplement_2(_self, "at: see atIfPresentIfAbsent");
  }, ["self", "key"]),
], [
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQlzZWxmLmF0SWZQcmVzZW50SWZBYnNlbnQoa2V5LCBpZGVudGl0eS8xLCBpZkFic2VudC8wKQoJfQ==",
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    return _atIfPresentIfAbsent_4(_self, _key, _identity_1, _ifAbsent_0);
  }, ["self", "key", "ifAbsent/0"]),
], [
  ["atIfPresent"],
  ["self", "key", "ifPresent/1"],
  "eyA6c2VsZiA6a2V5IDppZlByZXNlbnQvMSB8CgkJc2VsZi5hdElmUHJlc2VudElmQWJzZW50KGtleSwgaWZQcmVzZW50LzEpIHsKCQkJc2VsZi5lcnJvcignYXRJZlByZXNlbnQ6IGtleSBub3QgcHJlc2VudCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _key, _ifPresent_1) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _key, _ifPresent_1",
    ); /* Statements */
    return _atIfPresentIfAbsent_4(
      _self,
      _key,
      _ifPresent_1,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "atIfPresent: key not present");
      }, []),
    );
  }, ["self", "key", "ifPresent/1"]),
], [
  ["atIfPresentIfAbsent"],
  ["self", "key", "ifPresent/1", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZlByZXNlbnQvMSA6aWZBYnNlbnQvMCB8CgkJbGV0IHZhbGlkS2V5ID0gc2VsZi52YWxpZGF0ZUtleShrZXkpOwoJCXNlbGYudW5jaGVja2VkTWF0Y2godmFsaWRLZXkpLnRoZW4geyA6YW5zd2VyIHwKCQkJYW5zd2VyLmlzUmVzcG9uc2UuaWYgewoJCQkJaWZQcmVzZW50KGFuc3dlcikKCQkJfSB7CgkJCQlpZkFic2VudCgpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _key, _ifPresent_1, _ifAbsent_0) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _key, _ifPresent_1, _ifAbsent_0",
    );
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifPresent_1, _ifAbsent_0",
    ); /* Statements */
    let _validKey = _validateKey_2(_self, _key);
    return _then_2(
      _uncheckedMatch_2(_self, _validKey),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _if_3(
          _isResponse_1(_answer),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifPresent_1(_answer);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifAbsent_0();
          }, []),
        );
      }, ["answer"]),
    );
  }, ["self", "key", "ifPresent/1", "ifAbsent/0"]),
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLnNob3VsZE5vdEltcGxlbWVudCgnaW5jbHVkZXNLZXk6IHNlZSBwdXQhIGFuZCByZW1vdmVLZXlJZkFic2VudCEnKQoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _shouldNotImplement_2(
      _self,
      "includesKey: see put! and removeKeyIfAbsent!",
    );
  }, ["self", "key"]),
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJbGV0IHZhbGlkS2V5ID0gc2VsZi52YWxpZGF0ZUtleShrZXkpOwoJCWxldCB2YWxpZFZhbHVlID0gc2VsZi52YWxpZGF0ZVZhbHVlKHZhbHVlKTsKCQlzZWxmLnVuY2hlY2tlZFB1dCEodmFsaWRLZXksIHZhbGlkVmFsdWUpCgl9",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Statements */
    let _validKey = _validateKey_2(_self, _key);
    let _validValue = _validateValue_2(_self, _value);
    return _uncheckedPutInPlace_3(_self, _validKey, _validValue);
  }, ["self", "key", "value"]),
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJbGV0IHZhbGlkS2V5ID0gc2VsZi52YWxpZGF0ZUtleShrZXkpOwoJCXNlbGYudW5jaGVja2VkRGVsZXRlKHZhbGlkS2V5KS50aGVuIHsgOmFuc3dlciB8CgkJCWFuc3dlci5pZkZhbHNlIHsKCQkJCWFGdW5jdGlvbigpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    ); /* Statements */
    let _validKey = _validateKey_2(_self, _key);
    return _then_2(
      _uncheckedDelete_2(_self, _validKey),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _ifFalse_2(
          _answer,
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_0();
          }, []),
        );
      }, ["answer"]),
    );
  }, ["self", "key", "aFunction/0"]),
], [
  ["uncheckedDelete"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5kZWxldGUoX2tleSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.delete(_key);
  }, ["self", "key"]),
], [
  ["uncheckedMatch"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5tYXRjaChfa2V5KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.match(_key);
  }, ["self", "key"]),
], [
  ["uncheckedPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucHV0KF9rZXksIF92YWx1ZSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    return _self.put(_key, _value);
  }, ["self", "key", "value"]),
], [
  ["validateKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQkoa2V5LmlzVXJsIHwgeyBrZXkuaXNSZXF1ZXN0IH0pLmlmIHsKCQkJa2V5CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0NhY2hlPj52YWxpZGF0ZUtleToga2V5IG5vdCBVcmwgb3IgUmVxdWVzdCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isUrl_1(_key),
        sl.annotateFunction(function () {
          /* Statements */
          return _isRequest_1(_key);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _key;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Cache>>validateKey: key not Url or Request");
      }, []),
    );
  }, ["self", "key"]),
], [
  ["validateValue"],
  ["self", "value"],
  "eyA6c2VsZiA6dmFsdWUgfAoJCXZhbHVlLmlzUmVzcG9uc2UuaWYgewoJCQl2YWx1ZQoJCX0gewoJCQlzZWxmLmVycm9yKCdDYWNoZT4+dmFsaWRhdGVWYWx1ZTogdmFsdWUgbm90IFJlc3BvbnNlJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _value) {
    /* Statements */
    return _if_3(
      _isResponse_1(_value),
      sl.annotateFunction(function () {
        /* Statements */
        return _value;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Cache>>validateValue: value not Response");
      }, []),
    );
  }, ["self", "value"]),
]]);
