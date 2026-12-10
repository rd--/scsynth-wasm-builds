_declareType_6(
  "ContinuousMarkovProcess",
  false,
  "ContinuousMarkovProcess",
  ["@Object"],
  ["p0", "q"],
  "List",
);
_declareMethodList_3(["ContinuousMarkovProcess"], "ContinuousMarkovProcess", [[
  ["Stream"],
  ["self", "r", "t0"],
  "eyA6c2VsZiA6ciA6dDAgfAoJCWxldCBwMCA9IEFsaWFzTWV0aG9kKHNlbGYucDApOwoJCWxldCBtID0gc2VsZi50cmFuc2l0aW9uTWF0cml4LmNvbGxlY3QoQWxpYXNNZXRob2QvMSk7CgkJbGV0IGggPSBzZWxmLnRyYW5zaXRpb25SYXRlVmVjdG9yOwoJCWxldCB0ID0gdDA7CgkJbGV0IHggPSBwMC5uZXh0UmFuZG9tKHIpOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IHogPSBbdCwgeF07CgkJCXggOj0gbVt4XS5uZXh0UmFuZG9tKHIpOwoJCQl0IDo9IHQgKyByLmV4cG9uZW50aWFsRGlzdHJpYnV0aW9uKGhbeF0pOwoJCQl6CgkJfSB7CgkJCXQgOj0gdDA7CgkJCXggOj0gcDAubmV4dFJhbmRvbShyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _r, _t0) {
    /* Statements */
    let _p0 = _AliasMethod_1(_p0_1(_self));
    let _m = _collect_2(_transitionMatrix_1(_self), _AliasMethod_1);
    let _h = _transitionRateVector_1(_self);
    let _t = _t0;
    let _x = _nextRandom_2(_p0, _r);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _z = [_t, _x];
        _x = _nextRandom_2(_at_2(_m, _x), _r);
        _t = _plusSign_2(_t, _exponentialDistribution_2(_r, _at_2(_h, _x)));
        return _z;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _t = _t0;
        return _x = _nextRandom_2(_p0, _r);
      }, []),
    );
  }, ["self", "r", "t0"]),
], [
  ["holdingTimeMean"],
  ["self"],
  "eyA6c2VsZiB8CgkJMSAvIHNlbGYudHJhbnNpdGlvblJhdGVWZWN0b3IKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1n, _transitionRateVector_1(_self));
  }, ["self"]),
], [
  ["initialProbabilities"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _p0_1(_self);
  }, ["self"]),
], [
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJbGV0IFt0TWluLCB0TWF4XSA9IHQ7CgkJc2VsZi5TdHJlYW0ociwgdE1pbikudGltZVNlcmllc1JhbmRvbUZ1bmN0aW9uKHQsIG4pCgl9",
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_t, 2n);
    let _tMin = _at_2(__SplVar1, 1n);
    let _tMax = _at_2(__SplVar1, 2n);
    return _timeSeriesRandomFunction_3(_Stream_3(_self, _r, _tMin), _t, _n);
  }, ["self", "r", "t", "n"]),
], [
  ["transitionMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHEgPSBzZWxmLnE7CgkJbGV0IFttLCBuXSA9IHEuc2hhcGU7CgkJbGV0IHQgPSBbbSwgbl0uemVyb01hdHJpeDsKCQkxLnRvRG8obSkgeyA6aSB8CgkJCWxldCBoID0gcVtpXVtpXS5hYnM7CgkJCWxldCByID0gKGggPSAwKS5pZiB7IDAgfSB7IDEgLyBoIH07CgkJCTEudG9EbyhuKSB7IDpqIHwKCQkJCShpICE9IGopLmlmVHJ1ZSB7CgkJCQkJdFtpXVtqXSA6PSBxW2ldW2pdICogcgoJCQkJfQoJCQl9OwoJCQl0W2ldW2ldIDo9ICgxIC0gdFtpXS5zdW0pLmFicwoJCX07CgkJdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _q = _q_1(_self);
    let __SplVar2 = _assertIsOfSize_2(_shape_1(_q), 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    let _t = _zeroMatrix_1([_m, _n]);
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _h = _abs_1(_at_2(_at_2(_q, _i), _i));
        let _r = _if_3(
          _equalsSign_2(_h, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(1n, _h);
          }, []),
        );
        _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_i, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _at_2(_t, _i),
                  _j,
                  _asterisk_2(_at_2(_at_2(_q, _i), _j), _r),
                );
              }, []),
            );
          }, ["j"]),
        );
        return _putInPlace_3(
          _at_2(_t, _i),
          _i,
          _abs_1(_hyphenMinus_2(1n, _sum_1(_at_2(_t, _i)))),
        );
      }, ["i"]),
    );
    return _t;
  }, ["self"]),
], [
  ["transitionRateVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5xLmRpYWdvbmFsLmFicwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _abs_1(_diagonal_1(_q_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ContinuousMarkovProcess", [[
  ["ContinuousMarkovProcess"],
  ["p0", "q"],
  "eyA6cDAgOnEgfAoJCXVuY2hlY2tlZENvbnRpbnVvdXNNYXJrb3ZQcm9jZXNzKHAwLCBxKQoJfQ==",
  sl.annotateFunction(function (_p0, _q) {
    /* Statements */
    return _uncheckedContinuousMarkovProcess_2(_p0, _q);
  }, ["p0", "q"]),
], [
  ["ContinuousMarkovProcess"],
  ["p0", "m", "mu"],
  "eyA6cDAgOm0gOm11IHwKCQlsZXQgbiA9IG0uc2l6ZTsKCQlsZXQgcSA9IHsgOmkgOmogfAoJCQkoaSA9IGopLmlmIHsKCQkJCW11W2ldLi0KCQkJfSB7CgkJCQltW2ldW2pdICogbXVbaV0KCQkJfQoJCX0udGFibGUoMS50byhuKSwgMS50byhuKSk7CgkJQ29udGludW91c01hcmtvdlByb2Nlc3MocDAsIHEpCgl9",
  sl.annotateFunction(function (_p0, _m, _mu) {
    /* Statements */
    let _n = _size_1(_m);
    let _q = _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_i, _j),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_1(_at_2(_mu, _i));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(_at_2(_at_2(_m, _i), _j), _at_2(_mu, _i));
          }, []),
        );
      }, ["i", "j"]),
      _to_2(1n, _n),
      _to_2(1n, _n),
    );
    return _ContinuousMarkovProcess_2(_p0, _q);
  }, ["p0", "m", "mu"]),
]]);
