_declareTrait_2("@Cache", "Cache");
_declareMethodList_3(["@Cache"], "Cache", [[
  ["cache"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BDYWNoZT4+Y2FjaGUnKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "@Cache>>cache");
  },
], [
  ["cached"],
  ["self", "key", "constructor/0"],
  "eyA6c2VsZiA6a2V5IFN0cmluZyA6Y29uc3RydWN0b3IvMCB8CgkJc2VsZi5jYWNoZS5hdElmQWJzZW50UHV0IShrZXksIGNvbnN0cnVjdG9yLzApCgl9",
  function (_self, _key, _constructor_0) {
    sl.splArityCheck(
      _constructor_0,
      0,
      "Function definition: _self, _key, _constructor_0",
    );

    _key = _String_1(_key);
    return _atIfAbsentPutInPlace_3(_cache_1(_self), _key, _constructor_0);
  },
], [
  ["whenCached"],
  ["self", "key", "asyncConstructor/0"],
  "eyA6c2VsZiA6a2V5IFN0cmluZyA6YXN5bmNDb25zdHJ1Y3Rvci8wIHwKCQlzZWxmLmNhY2hlLmluY2x1ZGVzSW5kZXgoa2V5KS5pZiB7CgkJCXNlbGYuY2FjaGVba2V5XQoJCX0gewoJCQlhc3luY0NvbnN0cnVjdG9yKCkudGhlbiB7IDphbnN3ZXIgfAoJCQkJc2VsZi5jYWNoZVtrZXldIDo9IGFuc3dlcjsKCQkJCWFuc3dlcgoJCQl9CgkJfQoJfQ==",
  function (_self, _key, _asyncConstructor_0) {
    sl.splArityCheck(
      _asyncConstructor_0,
      0,
      "Function definition: _self, _key, _asyncConstructor_0",
    );

    _key = _String_1(_key);
    return _if_3(_includesIndex_2(_cache_1(_self), _key), function () {
      return _at_2(_cache_1(_self), _key);
    }, function () {
      return _then_2(_asyncConstructor_0(), function (_answer) {
        _putInPlace_3(_cache_1(_self), _key, _answer);
        return _answer;
      });
    });
  },
]]);
_declareType_6("Cache", true, "Cache", ["@Object"], [], null);
_declareMethodList_3(["Cache"], "Cache", [[
  ["at"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLnNob3VsZE5vdEltcGxlbWVudCgnYXQ6IHNlZSBhdElmUHJlc2VudElmQWJzZW50JykKCX0=",
  function (_self, _key) {
    return _shouldNotImplement_2(_self, "at: see atIfPresentIfAbsent");
  },
], [
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQlzZWxmLmF0SWZQcmVzZW50SWZBYnNlbnQoa2V5LCBpZGVudGl0eS8xLCBpZkFic2VudC8wKQoJfQ==",
  function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    );

    return _atIfPresentIfAbsent_4(_self, _key, _identity_1, _ifAbsent_0);
  },
], [
  ["atIfPresent"],
  ["self", "key", "ifPresent/1"],
  "eyA6c2VsZiA6a2V5IDppZlByZXNlbnQvMSB8CgkJc2VsZi5hdElmUHJlc2VudElmQWJzZW50KGtleSwgaWZQcmVzZW50LzEpIHsKCQkJc2VsZi5lcnJvcignYXRJZlByZXNlbnQ6IGtleSBub3QgcHJlc2VudCcpCgkJfQoJfQ==",
  function (_self, _key, _ifPresent_1) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _key, _ifPresent_1",
    );

    return _atIfPresentIfAbsent_4(_self, _key, _ifPresent_1, function () {
      return _error_2(_self, "atIfPresent: key not present");
    });
  },
], [
  ["atIfPresentIfAbsent"],
  ["self", "key", "ifPresent/1", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZlByZXNlbnQvMSA6aWZBYnNlbnQvMCB8CgkJbGV0IHZhbGlkS2V5ID0gc2VsZi52YWxpZGF0ZUtleShrZXkpOwoJCXNlbGYudW5jaGVja2VkTWF0Y2godmFsaWRLZXkpLnRoZW4geyA6YW5zd2VyIHwKCQkJYW5zd2VyLmlzUmVzcG9uc2UuaWYgewoJCQkJaWZQcmVzZW50KGFuc3dlcikKCQkJfSB7CgkJCQlpZkFic2VudCgpCgkJCX0KCQl9Cgl9",
  function (_self, _key, _ifPresent_1, _ifAbsent_0) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _key, _ifPresent_1, _ifAbsent_0",
    );
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifPresent_1, _ifAbsent_0",
    );

    let _validKey = _validateKey_2(_self, _key);
    return _then_2(_uncheckedMatch_2(_self, _validKey), function (_answer) {
      return _if_3(_isResponse_1(_answer), function () {
        return _ifPresent_1(_answer);
      }, function () {
        return _ifAbsent_0();
      });
    });
  },
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLnNob3VsZE5vdEltcGxlbWVudCgnaW5jbHVkZXNLZXk6IHNlZSBwdXQhIGFuZCByZW1vdmVLZXlJZkFic2VudCEnKQoJfQ==",
  function (_self, _key) {
    return _shouldNotImplement_2(
      _self,
      "includesKey: see put! and removeKeyIfAbsent!",
    );
  },
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJbGV0IHZhbGlkS2V5ID0gc2VsZi52YWxpZGF0ZUtleShrZXkpOwoJCWxldCB2YWxpZFZhbHVlID0gc2VsZi52YWxpZGF0ZVZhbHVlKHZhbHVlKTsKCQlzZWxmLnVuY2hlY2tlZFB1dCEodmFsaWRLZXksIHZhbGlkVmFsdWUpCgl9",
  function (_self, _key, _value) {
    let _validKey = _validateKey_2(_self, _key);
    let _validValue = _validateValue_2(_self, _value);
    return _uncheckedPutInPlace_3(_self, _validKey, _validValue);
  },
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJbGV0IHZhbGlkS2V5ID0gc2VsZi52YWxpZGF0ZUtleShrZXkpOwoJCXNlbGYudW5jaGVja2VkRGVsZXRlKHZhbGlkS2V5KS50aGVuIHsgOmFuc3dlciB8CgkJCWFuc3dlci5pZkZhbHNlIHsKCQkJCWFGdW5jdGlvbigpCgkJCX0KCQl9Cgl9",
  function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    );

    let _validKey = _validateKey_2(_self, _key);
    return _then_2(_uncheckedDelete_2(_self, _validKey), function (_answer) {
      return _ifFalse_2(_answer, function () {
        return _aFunction_0();
      });
    });
  },
], [
  ["uncheckedDelete"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiAoQ2FjaGUsIFN0cmluZykgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMS5kZWxldGUocDIpOwoJCT4KCX0=",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.delete(p2);
  },
], [
  ["uncheckedMatch"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiAoQ2FjaGUsIFN0cmluZykgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMS5tYXRjaChwMik7CgkJPgoJfQ==",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.match(p2);
  },
], [
  ["uncheckedPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToJLyogKENhY2hlLCBTdHJpbmcsIFJlc3BvbnNlKSAtPiBQcm9taXNlICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9rZXk7CgkJY29uc3QgcDMgPSBfdmFsdWU7CgkJcmV0dXJuIHAxLnB1dChwMiwgcDMpOwoJCT4KCX0=",
  function (_self, _key, _value) {
    const p1 = _self;
    const p2 = _key;
    const p3 = _value;
    return p1.put(p2, p3);
  },
], [
  ["validateKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQkoCgkJCWtleS5pc1VybCB8IHsKCQkJCWtleS5pc1JlcXVlc3QKCQkJfQoJCSkuaWYgewoJCQlrZXkKCQl9IHsKCQkJc2VsZi5lcnJvcignQ2FjaGU+PnZhbGlkYXRlS2V5OiBrZXkgbm90IFVybCBvciBSZXF1ZXN0JykKCQl9Cgl9",
  function (_self, _key) {
    return _if_3(
      _verticalLine_2(_isUrl_1(_key), function () {
        return _isRequest_1(_key);
      }),
      function () {
        return _key;
      },
      function () {
        return _error_2(_self, "Cache>>validateKey: key not Url or Request");
      },
    );
  },
], [
  ["validateValue"],
  ["self", "value"],
  "eyA6c2VsZiA6dmFsdWUgfAoJCXZhbHVlLmlzUmVzcG9uc2UuaWYgewoJCQl2YWx1ZQoJCX0gewoJCQlzZWxmLmVycm9yKCdDYWNoZT4+dmFsaWRhdGVWYWx1ZTogdmFsdWUgbm90IFJlc3BvbnNlJykKCQl9Cgl9",
  function (_self, _value) {
    return _if_3(_isResponse_1(_value), function () {
      return _value;
    }, function () {
      return _error_2(_self, "Cache>>validateValue: value not Response");
    });
  },
]]);
