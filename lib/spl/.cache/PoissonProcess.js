_declareType_6(
  "PoissonProcess",
  false,
  "PoissonProcess",
  ["@Object"],
  ["mu"],
  "Float",
);
_declareMethodList_3(["PoissonProcess"], "PoissonProcess", [[
  ["Stream"],
  ["self", "r", "t0"],
  "eyA6c2VsZiA6ciA6dDAgfAoJCWxldCBtdSA9IHNlbGYubXU7CgkJbGV0IHQgPSB0MDsKCQlsZXQgayA9IDA7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlsZXQgYW5zd2VyID0gW3QsIGtdOwoJCQl0IDo9IHQgKyByLmV4cG9uZW50aWFsRGlzdHJpYnV0aW9uKG11KTsKCQkJayA6PSBrICsgMTsKCQkJYW5zd2VyCgkJfSB7CgkJCXQgOj0gdDA7CgkJCWsgOj0gMAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _r, _t0) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _t = _t0;
    let _k = 0n;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [_t, _k];
        _t = _plusSign_2(_t, _exponentialDistribution_2(_r, _mu));
        _k = _plusSign_2(_k, 1n);
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _t = _t0;
        return _k = 0n;
      }, []),
    );
  }, ["self", "r", "t0"]),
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
]]);
_declareMethodList_3(["Float"], "PoissonProcess", [[
  ["PoissonProcess"],
  ["mu"],
  "eyA6bXUgfAoJCXVuY2hlY2tlZFBvaXNzb25Qcm9jZXNzKG11KQoJfQ==",
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return _uncheckedPoissonProcess_1(_mu);
  }, ["mu"]),
]]);
