/*  Requires: Function  */

_declareMethodList_3(["Function"], "Adverb", [[
  ["atop"],
  ["self/2", "aFunction/1"],
  "eyA6c2VsZi8yIDphRnVuY3Rpb24vMSB8CgkJeyA6YW5PYmplY3QgOmFub3RoZXJPYmplY3QgfAoJCQlhRnVuY3Rpb24oc2VsZihhbk9iamVjdCwgYW5vdGhlck9iamVjdCkpCgkJfQoJfQ==",
  function (_self_2, _aFunction_1) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_2, _aFunction_1",
    );

    return function (_anObject, _anotherObject) {
      return _aFunction_1(_self_2(_anObject, _anotherObject));
    };
  },
], [
  ["bindLeft", "bind"],
  ["self/2", "anObject"],
  "eyA6c2VsZi8yIDphbk9iamVjdCB8CgkJeyA6ZWFjaCB8CgkJCXNlbGYoYW5PYmplY3QsIGVhY2gpCgkJfQoJfQ==",
  function (_self_2, _anObject) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject",
    );

    return function (_each) {
      return _self_2(_anObject, _each);
    };
  },
], [
  ["bindRight"],
  ["self/2", "anObject"],
  "eyA6c2VsZi8yIDphbk9iamVjdCB8CgkJeyA6ZWFjaCB8CgkJCXNlbGYoZWFjaCwgYW5PYmplY3QpCgkJfQoJfQ==",
  function (_self_2, _anObject) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject",
    );

    return function (_each) {
      return _self_2(_each, _anObject);
    };
  },
], [
  ["e"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0RXF1YWwoYmV0YSwgc2VsZi8yKQoJCX0KCX0=",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_alpha, _beta) {
      return _withCollectEqual_3(_alpha, _beta, _self_2);
    };
  },
], [
  ["each"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJndW1lbnRDb3VudCA9IDEpLmlmIHsKCQkJeyA6YUNvbGxlY3Rpb24gfAoJCQkJYUNvbGxlY3Rpb24uY29sbGVjdChzZWxmKQoJCQl9CgkJfSB7CgkJCXsgOmFscGhhIDpiZXRhIHwKCQkJCWFscGhhLndpdGhDb2xsZWN0KGJldGEubmVzdCwgc2VsZikKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_argumentCount_1(_self), 1n), function () {
      return function (_aCollection) {
        return _collect_2(_aCollection, _self);
      };
    }, function () {
      return function (_alpha, _beta) {
        return _withCollect_3(_alpha, _nest_1(_beta), _self);
      };
    });
  },
], [
  ["f"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0Rm9sZGluZyhiZXRhLCBzZWxmLzIpCgkJfQoJfQ==",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_alpha, _beta) {
      return _withCollectFolding_3(_alpha, _beta, _self_2);
    };
  },
], [
  ["inner"],
  ["self/2", "aFunction/2"],
  "eyA6c2VsZi8yIDphRnVuY3Rpb24vMiB8CgkJeyA6cCA6cSB8CgkJCXNlbGYvMi5pbm5lcihwLCBxLCBhRnVuY3Rpb24vMikKCQl9Cgl9",
  function (_self_2, _aFunction_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _aFunction_2",
    );
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self_2, _aFunction_2",
    );

    return function (_p, _q) {
      return _inner_4(_self_2, _p, _q, _aFunction_2);
    };
  },
], [
  ["map"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0KGJldGEsIHNlbGYvMikKCQl9Cgl9",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_alpha, _beta) {
      return _withCollect_3(_alpha, _beta, _self_2);
    };
  },
], [
  ["outer"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDp1IDp2IHwKCQkJdS5pc01hdHJpeC5pZiB7CgkJCQlsZXQgW20sIG5dID0gdS5zaGFwZTsKCQkJCXsgOmkgOmogfAoJCQkJCXVbaV1bal0gKiB2CgkJCQl9LnRhYmxlKDFMLnRvKG0pLCAxTC50byhuKSkKCQkJfSB7CgkJCQl1LmNvbGxlY3QgeyA6YWxwaGEgfAoJCQkJCXYuY29sbGVjdCB7IDpiZXRhIHwKCQkJCQkJc2VsZihhbHBoYSwgYmV0YSkKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_u, _v) {
      return _if_3(_isMatrix_1(_u), function () {
        let __SplVar1 = _assertIsOfSize_2(_shape_1(_u), 2n);
        let _m = _at_2(__SplVar1, 1n);
        let _n = _at_2(__SplVar1, 2n);
        return _table_3(
          function (_i, _j) {
            return _asterisk_2(_at_2(_at_2(_u, _i), _j), _v);
          },
          _to_2(1n, _m),
          _to_2(1n, _n),
        );
      }, function () {
        return _collect_2(_u, function (_alpha) {
          return _collect_2(_v, function (_beta) {
            return _self_2(_alpha, _beta);
          });
        });
      });
    };
  },
], [
  ["over"],
  ["f/2", "g/1"],
  "eyA6Zi8yIDpnLzEgfAoJCXsgOnAgOnEgfAoJCQlmKHAuZywgcS5nKQoJCX0KCX0=",
  function (_f_2, _g_1) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _g_1",
    );
    sl.splArityCheck(
      _g_1,
      1,
      "Function definition: _f_2, _g_1",
    );

    return function (_p, _q) {
      return _f_2(_g_1(_p), _g_1(_q));
    };
  },
], [
  ["power"],
  ["self/1", "count"],
  "eyA6c2VsZi8xIDpjb3VudCB8CgkJeyA6ZWFjaCB8CgkJCWNvdW50LnRpbWVzUmVwZWF0IHsKCQkJCWVhY2ggOj0gc2VsZihlYWNoKQoJCQl9OwoJCQllYWNoCgkJfQoJfQ==",
  function (_self_1, _count) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _count",
    );

    return function (_each) {
      _timesRepeat_2(_count, function () {
        return _each = _self_1(_each);
      });
      return _each;
    };
  },
], [
  ["s"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0VHJ1bmNhdGluZyhiZXRhLCBzZWxmLzIpCgkJfQoJfQ==",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_alpha, _beta) {
      return _withCollectTruncating_3(_alpha, _beta, _self_2);
    };
  },
], [
  ["self"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDplYWNoIHwKCQkJc2VsZihlYWNoLCBlYWNoKQoJCX0KCX0=",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_each) {
      return _self_2(_each, _each);
    };
  },
], [
  ["swap"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQkoc2VsZi8yLmFyZ3VtZW50Q291bnQgIT0gMikuaWZUcnVlIHsKCQkJc2VsZi8yLmVycm9yKCdzd2FwOiBub3QgdHdvIGFyZ3VtZW50IGZ1bmN0aW9uJykKCQl9OwoJCXsgOmFscGhhIDpiZXRhIHwKCQkJc2VsZihiZXRhLCBhbHBoYSkKCQl9Cgl9",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_argumentCount_1(_self_2), 2n),
      function () {
        return _error_2(_self_2, "swap: not two argument function");
      },
    );
    return function (_alpha, _beta) {
      return _self_2(_beta, _alpha);
    };
  },
], [
  ["t"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0VGFibGUoYmV0YSwgc2VsZi8yKQoJCX0KCX0=",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_alpha, _beta) {
      return _withCollectTable_3(_alpha, _beta, _self_2);
    };
  },
], [
  ["w"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0V3JhcHBpbmcoYmV0YSwgc2VsZi8yKQoJCX0KCX0=",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_alpha, _beta) {
      return _withCollectWrapping_3(_alpha, _beta, _self_2);
    };
  },
], [
  ["x"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0Q3Jvc3NlZChiZXRhLCBzZWxmLzIpCgkJfQoJfQ==",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );

    return function (_alpha, _beta) {
      return _withCollectCrossed_3(_alpha, _beta, _self_2);
    };
  },
]]);
