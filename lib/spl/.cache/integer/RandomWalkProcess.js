_declareType_6("RandomWalkProcess", false, "RandomWalkProcess", ["@Object"], [
  "p",
  "q",
], "Float");
_declareMethodList_3(["RandomWalkProcess"], "RandomWalkProcess", [[
  ["Stream"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJbGV0IHEgPSBzZWxmLnE7CgkJbGV0IHggPSAwLjA7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlsZXQgdSA9IHIubmV4dFJhbmRvbUZsb2F0OwoJCQkodSA8IHApLmlmIHsKCQkJCXggOj0geCArIDEuMAoJCQl9IHsKCQkJCSh1IDwgKHAgKyBxKSkuaWZUcnVlIHsKCQkJCQl4IDo9IHggLSAxLjAKCQkJCX0KCQkJfTsKCQkJeAoJCX0gewoJCQl4IDo9IDAuMAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _p = _p_1(_self);
    let _q = _q_1(_self);
    let _x = 0.0;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _nextRandomFloat_1(_r);
        _if_3(
          _lessThanSign_2(_u, _p),
          sl.annotateFunction(function () {
            /* Statements */
            return _x = _plusSign_2(_x, 1.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _lessThanSign_2(_u, _plusSign_2(_p, _q)),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = _hyphenMinus_2(_x, 1.0);
              }, []),
            );
          }, []),
        );
        return _x;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _x = 0.0;
      }, []),
    );
  }, ["self", "r"]),
], [
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJU3RyZWFtKHNlbGYsIHIpLnZhbHVlU2VyaWVzUmFuZG9tRnVuY3Rpb24odCwgbikKCX0=",
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    return _valueSeriesRandomFunction_3(_Stream_2(_self, _r), _t, _n);
  }, ["self", "r", "t", "n"]),
]]);
_declareMethodList_3(["Float"], "RandomWalkProcess", [[
  ["RandomWalkProcess"],
  ["p", "q"],
  "eyA6cCA6cSBGbG9hdCB8CgkJdW5jaGVja2VkUmFuZG9tV2Fsa1Byb2Nlc3MocCwgcSkKCX0=",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    _q = _Float_1(_q);
    return _uncheckedRandomWalkProcess_2(_p, _q);
  }, ["p", "q"]),
]]);
