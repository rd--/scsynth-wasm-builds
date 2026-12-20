_declareType_6("BernoulliProcess", false, "BernoulliProcess", ["@Object"], [
  "p",
], "Float");
_declareMethodList_3(["BernoulliProcess"], "BernoulliProcess", [[
  ["Stream"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQkoci5uZXh0UmFuZG9tRmxvYXQgPCBwKS5ib29sZQoJCX0gewoJCQluaWwKCQl9Cgl9",
  function (_self, _r) {
    let _p = _p_1(_self);
    return _FunctionStream_2(function () {
      return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_r), _p));
    }, function () {
      return null;
    });
  },
], [
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJc2VsZi5TdHJlYW0ocikudmFsdWVTZXJpZXNSYW5kb21GdW5jdGlvbih0LCBuKQoJfQ==",
  function (_self, _r, _t, _n) {
    return _valueSeriesRandomFunction_3(_Stream_2(_self, _r), _t, _n);
  },
]]);
_declareMethodList_3(["Float"], "BernoulliProcess", [[
  ["BernoulliProcess"],
  ["p"],
  "eyA6cCB8CgkJdW5jaGVja2VkQmVybm91bGxpUHJvY2VzcyhwKQoJfQ==",
  function (_p) {
    return _uncheckedBernoulliProcess_1(_p);
  },
]]);
