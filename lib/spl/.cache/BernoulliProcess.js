_declareType_6("BernoulliProcess", false, "BernoulliProcess", ["@Object"], [
  "p",
], "Float");
_declareMethodList_3(["BernoulliProcess"], "BernoulliProcess", [[
  ["Stream"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQkoci5uZXh0UmFuZG9tRmxvYXQgPCBwKS5ib29sZQoJCX0gewoJCQluaWwKCQl9Cgl9",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _p = _p_1(_self);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_r), _p));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self", "r"]),
], [
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJc2VsZi5TdHJlYW0ocikudmFsdWVTZXJpZXNSYW5kb21GdW5jdGlvbih0LCBuKQoJfQ==",
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    return _valueSeriesRandomFunction_3(_Stream_2(_self, _r), _t, _n);
  }, ["self", "r", "t", "n"]),
]]);
_declareMethodList_3(["Float"], "BernoulliProcess", [[
  ["BernoulliProcess"],
  ["p"],
  "eyA6cCB8CgkJdW5jaGVja2VkQmVybm91bGxpUHJvY2VzcyhwKQoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _uncheckedBernoulliProcess_1(_p);
  }, ["p"]),
]]);
