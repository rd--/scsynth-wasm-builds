/*  Requires: Function  */

_declareMethodList_3(["Function"], "Adverb", [[
  ["atop"],
  ["self/2", "aFunction/1"],
  "eyA6c2VsZi8yIDphRnVuY3Rpb24vMSB8CgkJeyA6YW5PYmplY3QgOmFub3RoZXJPYmplY3QgfAoJCQlhRnVuY3Rpb24oc2VsZihhbk9iamVjdCwgYW5vdGhlck9iamVjdCkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_2, _aFunction_1) {
    sl.splArityCheck(_self_2, 2, "Function definition: _self_2, _aFunction_1");
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_2, _aFunction_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject, _anotherObject) {
      /* Statements */
      return _aFunction_1(_self_2(_anObject, _anotherObject));
    }, ["anObject", "anotherObject"]);
  }, ["self/2", "aFunction/1"]),
], [
  ["bindLeft", "bind"],
  ["self/2", "anObject"],
  "eyA6c2VsZi8yIDphbk9iamVjdCB8CgkJeyA6ZWFjaCB8CgkJCXNlbGYoYW5PYmplY3QsIGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_2, _anObject) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject",
    ); /* Statements */
    return sl.annotateFunction(function (_each) {
      /* Statements */
      return _self_2(_anObject, _each);
    }, ["each"]);
  }, ["self/2", "anObject"]),
], [
  ["bindRight"],
  ["self/2", "anObject"],
  "eyA6c2VsZi8yIDphbk9iamVjdCB8CgkJeyA6ZWFjaCB8CgkJCXNlbGYoZWFjaCwgYW5PYmplY3QpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_2, _anObject) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject",
    ); /* Statements */
    return sl.annotateFunction(function (_each) {
      /* Statements */
      return _self_2(_each, _anObject);
    }, ["each"]);
  }, ["self/2", "anObject"]),
], [
  ["e"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0RXF1YWwoYmV0YSwgc2VsZi8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_alpha, _beta) {
      /* Statements */
      return _withCollectEqual_3(_alpha, _beta, _self_2);
    }, ["alpha", "beta"]);
  }, ["self/2"]),
], [
  ["each"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJndW1lbnRDb3VudCA9IDEpLmlmIHsKCQkJeyA6YUNvbGxlY3Rpb24gfAoJCQkJYUNvbGxlY3Rpb24uY29sbGVjdChzZWxmKQoJCQl9CgkJfSB7CgkJCXsgOmFscGhhIDpiZXRhIHwKCQkJCWFscGhhLndpdGhDb2xsZWN0KGJldGEubmVzdCwgc2VsZikKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_argumentCount_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_aCollection) {
          /* Statements */
          return _collect_2(_aCollection, _self);
        }, ["aCollection"]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_alpha, _beta) {
          /* Statements */
          return _withCollect_3(_alpha, _nest_1(_beta), _self);
        }, ["alpha", "beta"]);
      }, []),
    );
  }, ["self"]),
], [
  ["f"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0Rm9sZGluZyhiZXRhLCBzZWxmLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_alpha, _beta) {
      /* Statements */
      return _withCollectFolding_3(_alpha, _beta, _self_2);
    }, ["alpha", "beta"]);
  }, ["self/2"]),
], [
  ["inner"],
  ["self/2", "aFunction/2"],
  "eyA6c2VsZi8yIDphRnVuY3Rpb24vMiB8CgkJeyA6cCA6cSB8CgkJCXNlbGYvMi5pbm5lcihwLCBxLCBhRnVuY3Rpb24vMikKCQl9Cgl9",
  sl.annotateFunction(function (_self_2, _aFunction_2) {
    sl.splArityCheck(_self_2, 2, "Function definition: _self_2, _aFunction_2");
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self_2, _aFunction_2",
    ); /* Statements */
    return sl.annotateFunction(function (_p, _q) {
      /* Statements */
      return _inner_4(_self_2, _p, _q, _aFunction_2);
    }, ["p", "q"]);
  }, ["self/2", "aFunction/2"]),
], [
  ["map"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0KGJldGEsIHNlbGYvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_alpha, _beta) {
      /* Statements */
      return _withCollect_3(_alpha, _beta, _self_2);
    }, ["alpha", "beta"]);
  }, ["self/2"]),
], [
  ["outer"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDp1IDp2IHwKCQkJdS5pc01hdHJpeC5pZiB7CgkJCQlsZXQgW20sIG5dID0gdS5zaGFwZTsKCQkJCXsgOmkgOmogfAoJCQkJCXVbaV1bal0gKiB2CgkJCQl9LnRhYmxlKDFMLnRvKG0pLCAxTC50byhuKSkKCQkJfSB7CgkJCQl1LmNvbGxlY3QgeyA6YWxwaGEgfAoJCQkJCXYuY29sbGVjdCB7IDpiZXRhIHwKCQkJCQkJc2VsZihhbHBoYSwgYmV0YSkKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      return _if_3(
        _isMatrix_1(_u),
        sl.annotateFunction(function () {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(_shape_1(_u), 2n);
          let _m = _at_2(__SplVar1, 1n);
          let _n = _at_2(__SplVar1, 2n);
          return _table_3(
            sl.annotateFunction(function (_i, _j) {
              /* Statements */
              return _asterisk_2(_at_2(_at_2(_u, _i), _j), _v);
            }, ["i", "j"]),
            _to_2(1n, _m),
            _to_2(1n, _n),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(
            _u,
            sl.annotateFunction(function (_alpha) {
              /* Statements */
              return _collect_2(
                _v,
                sl.annotateFunction(function (_beta) {
                  /* Statements */
                  return _self_2(_alpha, _beta);
                }, ["beta"]),
              );
            }, ["alpha"]),
          );
        }, []),
      );
    }, ["u", "v"]);
  }, ["self/2"]),
], [
  ["over"],
  ["f/2", "g/1"],
  "eyA6Zi8yIDpnLzEgfAoJCXsgOnAgOnEgfAoJCQlmKHAuZywgcS5nKQoJCX0KCX0=",
  sl.annotateFunction(function (_f_2, _g_1) {
    sl.splArityCheck(_f_2, 2, "Function definition: _f_2, _g_1");
    sl.splArityCheck(
      _g_1,
      1,
      "Function definition: _f_2, _g_1",
    ); /* Statements */
    return sl.annotateFunction(function (_p, _q) {
      /* Statements */
      return _f_2(_g_1(_p), _g_1(_q));
    }, ["p", "q"]);
  }, ["f/2", "g/1"]),
], [
  ["power"],
  ["self/1", "count"],
  "eyA6c2VsZi8xIDpjb3VudCB8CgkJeyA6ZWFjaCB8CgkJCWNvdW50LnRpbWVzUmVwZWF0IHsKCQkJCWVhY2ggOj0gc2VsZihlYWNoKQoJCQl9OwoJCQllYWNoCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_1, _count) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _count",
    ); /* Statements */
    return sl.annotateFunction(function (_each) {
      /* Statements */
      _timesRepeat_2(
        _count,
        sl.annotateFunction(function () {
          /* Statements */
          return _each = _self_1(_each);
        }, []),
      );
      return _each;
    }, ["each"]);
  }, ["self/1", "count"]),
], [
  ["s"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0VHJ1bmNhdGluZyhiZXRhLCBzZWxmLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_alpha, _beta) {
      /* Statements */
      return _withCollectTruncating_3(_alpha, _beta, _self_2);
    }, ["alpha", "beta"]);
  }, ["self/2"]),
], [
  ["self"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDplYWNoIHwKCQkJc2VsZihlYWNoLCBlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_each) {
      /* Statements */
      return _self_2(_each, _each);
    }, ["each"]);
  }, ["self/2"]),
], [
  ["swap"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQkoc2VsZi8yLmFyZ3VtZW50Q291bnQgIT0gMikuaWZUcnVlIHsKCQkJc2VsZi8yLmVycm9yKCdzd2FwOiBub3QgdHdvIGFyZ3VtZW50IGZ1bmN0aW9uJykKCQl9OwoJCXsgOmFscGhhIDpiZXRhIHwKCQkJc2VsZihiZXRhLCBhbHBoYSkKCQl9Cgl9",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_argumentCount_1(_self_2), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self_2, "swap: not two argument function");
      }, []),
    );
    return sl.annotateFunction(function (_alpha, _beta) {
      /* Statements */
      return _self_2(_beta, _alpha);
    }, ["alpha", "beta"]);
  }, ["self/2"]),
], [
  ["t"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0VGFibGUoYmV0YSwgc2VsZi8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_alpha, _beta) {
      /* Statements */
      return _withCollectTable_3(_alpha, _beta, _self_2);
    }, ["alpha", "beta"]);
  }, ["self/2"]),
], [
  ["w"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0V3JhcHBpbmcoYmV0YSwgc2VsZi8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_alpha, _beta) {
      /* Statements */
      return _withCollectWrapping_3(_alpha, _beta, _self_2);
    }, ["alpha", "beta"]);
  }, ["self/2"]),
], [
  ["x"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQl7IDphbHBoYSA6YmV0YSB8CgkJCWFscGhhLndpdGhDb2xsZWN0Q3Jvc3NlZChiZXRhLCBzZWxmLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Statements */
    return sl.annotateFunction(function (_alpha, _beta) {
      /* Statements */
      return _withCollectCrossed_3(_alpha, _beta, _self_2);
    }, ["alpha", "beta"]);
  }, ["self/2"]),
]]);
