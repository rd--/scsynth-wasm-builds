_declareType_6("RandomWalkProcess", false, "RandomWalkProcess", ["@Object"], [
  "p",
  "q",
], "Float");
_declareMethodList_3(["RandomWalkProcess"], "RandomWalkProcess", [[
  ["Stream"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJbGV0IHEgPSBzZWxmLnE7CgkJbGV0IHggPSAwLjA7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlsZXQgdSA9IHIubmV4dFJhbmRvbUZsb2F0OwoJCQkodSA8IHApLmlmIHsKCQkJCXggOj0geCArIDEuMAoJCQl9IHsKCQkJCSh1IDwgKHAgKyBxKSkuaWZUcnVlIHsKCQkJCQl4IDo9IHggLSAxLjAKCQkJCX0KCQkJfTsKCQkJeAoJCX0gewoJCQl4IDo9IDAuMAoJCX0KCX0=",
  function (_self, _r) {
    let _p = _p_1(_self);
    let _q = _q_1(_self);
    let _x = 0.0;
    return _FunctionStream_2(function () {
      let _u = _nextRandomFloat_1(_r);
      _if_3(_lessThanSign_2(_u, _p), function () {
        return _x = _plusSign_2(_x, 1.0);
      }, function () {
        return _ifTrue_2(_lessThanSign_2(_u, _plusSign_2(_p, _q)), function () {
          return _x = _hyphenMinus_2(_x, 1.0);
        });
      });
      return _x;
    }, function () {
      return _x = 0.0;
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
_declareMethodList_3(["Float"], "RandomWalkProcess", [[
  ["RandomWalkProcess"],
  ["p", "q"],
  "eyA6cCA6cSBGbG9hdCB8CgkJdW5jaGVja2VkUmFuZG9tV2Fsa1Byb2Nlc3MocCwgcSkKCX0=",
  function (_p, _q) {
    _q = _Float_1(_q);
    return _uncheckedRandomWalkProcess_2(_p, _q);
  },
]]);
