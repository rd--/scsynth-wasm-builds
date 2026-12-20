_declareType_6(
  "BinomialProcess",
  false,
  "BinomialProcess",
  ["@Object"],
  ["p"],
  "Float",
);
_declareMethodList_3(["BinomialProcess"], "BinomialProcess", [[
  ["Stream"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJbGV0IHggPSAwOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJeCA6PSB4ICsgKHIubmV4dFJhbmRvbUZsb2F0IDwgcCkuYm9vbGUKCQl9IHsKCQkJeCA6PSAwCgkJfQoJfQ==",
  function (_self, _r) {
    let _p = _p_1(_self);
    let _x = 0n;
    return _FunctionStream_2(function () {
      return _x = _plusSign_2(
        _x,
        _boole_1(_lessThanSign_2(_nextRandomFloat_1(_r), _p)),
      );
    }, function () {
      return _x = 0n;
    });
  },
], [
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJU3RyZWFtKHNlbGYsIHIpLnZhbHVlU2VyaWVzUmFuZG9tRnVuY3Rpb24odCwgbikKCX0=",
  function (_self, _r, _t, _n) {
    return _valueSeriesRandomFunction_3(_Stream_2(_self, _r), _t, _n);
  },
]]);
_declareMethodList_3(["Float"], "BinomialProcess", [[
  ["BinomialProcess"],
  ["p"],
  "eyA6cCB8CgkJdW5jaGVja2VkQmlub21pYWxQcm9jZXNzKHApCgl9",
  function (_p) {
    return _uncheckedBinomialProcess_1(_p);
  },
]]);
