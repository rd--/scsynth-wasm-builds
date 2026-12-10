_declareType_6(
  "DiscreteMarkovProcess",
  false,
  "DiscreteMarkovProcess",
  ["@Object"],
  ["p0", "m"],
  "List",
);
_declareMethodList_3(["DiscreteMarkovProcess"], "DiscreteMarkovProcess", [[
  ["Stream"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHAwID0gQWxpYXNNZXRob2Qoc2VsZi5wMCk7CgkJbGV0IG0gPSBzZWxmLm0uY29sbGVjdCgKCQkJQWxpYXNNZXRob2QvMQoJCSk7CgkJbGV0IHggPSBwMC5uZXh0UmFuZG9tKHIpOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IGggPSB4OwoJCQl4IDo9IG1beF0ubmV4dFJhbmRvbShyKTsKCQkJaAoJCX0gewoJCQl4IDo9IHAwLm5leHRSYW5kb20ocikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _p0 = _AliasMethod_1(_p0_1(_self));
    let _m = _collect_2(_m_1(_self), _AliasMethod_1);
    let _x = _nextRandom_2(_p0, _r);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _h = _x;
        _x = _nextRandom_2(_at_2(_m, _x), _r);
        return _h;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _x = _nextRandom_2(_p0, _r);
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
_declareMethodList_3(["List"], "DiscreteMarkovProcess", [[
  ["DiscreteMarkovProcess"],
  ["p0", "m"],
  "eyA6cDAgOm0gfAoJCXVuY2hlY2tlZERpc2NyZXRlTWFya292UHJvY2VzcyhwMCwgbSkKCX0=",
  sl.annotateFunction(function (_p0, _m) {
    /* Statements */
    return _uncheckedDiscreteMarkovProcess_2(_p0, _m);
  }, ["p0", "m"]),
]]);
_declareMethodList_3(["List"], "DiscreteMarkovProcess", [[
  ["stochasticMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0YXRlTGlzdCA9IHNlbGYuY2F0ZW5hdGUubnViLnNvcnQ7CgkJbGV0IGsgPSBzdGF0ZUxpc3Quc2l6ZTsKCQkoc3RhdGVMaXN0ID0gWzFMIC4uIGtdKS5pZiB7CgkJCWxldCBtID0gW2ssIGtdLnplcm9NYXRyaXg7CgkJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCQllYWNoLmFkamFjZW50UGFpcnNEbyB7IDppIDpqIHwKCQkJCQltW2ldW2pdIDo9IG1baV1bal0gKyAxTAoJCQkJfQoJCQl9OwoJCQltIC8gbS5jb2xsZWN0KHN1bS8xKQoJCX0gewoJCQlzZWxmLmVycm9yKCdzdG9jaGFzdGljTWF0cml4OiBpbnZhbGlkIG9ic2VydmF0aW9ucycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _stateList = _sort_1(_nub_1(_catenate_1(_self)));
    let _k = _size_1(_stateList);
    return _if_3(
      _equalsSign_2(_stateList, _listRange_2(1n, _k)),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _zeroMatrix_1([_k, _k]);
        _do_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _adjacentPairsDo_2(
              _each,
              sl.annotateFunction(function (_i, _j) {
                /* Statements */
                return _putInPlace_3(
                  _at_2(_m, _i),
                  _j,
                  _plusSign_2(_at_2(_at_2(_m, _i), _j), 1n),
                );
              }, ["i", "j"]),
            );
          }, ["each"]),
        );
        return _solidus_2(_m, _collect_2(_m, _sum_1));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "stochasticMatrix: invalid observations");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["TemporalData"], "DiscreteMarkovProcess", [[
  ["estimatedDiscreteMarkovProcess"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZhbHVlTGlzdDsKCQlsZXQgbSA9IHYuc3RvY2hhc3RpY01hdHJpeDsKCQlsZXQgayA9IG0uc2l6ZTsKCQlsZXQgaSA9IHYuY29sbGVjdChmaXJzdC8xKTsKCQlsZXQgcDAgPSBpLnN0b2NoYXN0aWNWZWN0b3Ioayk7CgkJRGlzY3JldGVNYXJrb3ZQcm9jZXNzKHAwLCBtKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _valueList_1(_self);
    let _m = _stochasticMatrix_1(_v);
    let _k = _size_1(_m);
    let _i = _collect_2(_v, _first_1);
    let _p0 = _stochasticVector_2(_i, _k);
    return _DiscreteMarkovProcess_2(_p0, _m);
  }, ["self"]),
]]);
