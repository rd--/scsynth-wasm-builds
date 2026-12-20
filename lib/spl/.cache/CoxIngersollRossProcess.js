_declareType_6(
  "CoxIngersollRossProcess",
  false,
  "CoxIngersollRossProcess",
  ["@Object"],
  ["mu", "sigma", "theta", "x0"],
  "Float",
);
_declareMethodList_3(["CoxIngersollRossProcess"], "CoxIngersollRossProcess", [[
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCB0aGV0YSA9IHNlbGYudGhldGE7CgkJbGV0IHgwID0gc2VsZi54MDsKCQlsZXQgYSA9IHsgOnkgOnQgfCBzaWdtYSAqIChtdSAtIHkpIH07CgkJbGV0IGIgPSB7IDp5IDp0IHwgc2lnbWEgKiB5LnNxcnQgfTsKCQlUZW1wb3JhbERhdGEoCgkJCXsKCQkJCXIuZXVsZXJNYXJ1eWFtYU1ldGhvZChhLzIsIGIvMiwgdCwgeDApLnRyYW5zcG9zZQoJCQl9ICEgbgoJCSkKCX0=",
  function (_self, _r, _t, _n) {
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _theta = _theta_1(_self);
    let _x0 = _x0_1(_self);
    let _a_2 = function (_y, _t) {
      return _asterisk_2(_sigma, _hyphenMinus_2(_mu, _y));
    };
    sl.splArityCheck(
      _a_2,
      2,
      "Initializer: _a_2",
    );
    let _b_2 = function (_y, _t) {
      return _asterisk_2(_sigma, _sqrt_1(_y));
    };
    sl.splArityCheck(
      _b_2,
      2,
      "Initializer: _b_2",
    );
    return _TemporalData_1(_exclamationMark_2(function () {
      return _transpose_1(_eulerMaruyamaMethod_5(_r, _a_2, _b_2, _t, _x0));
    }, _n));
  },
]]);
_declareMethodList_3(["Float"], "CoxIngersollRossProcess", [[
  ["CoxIngersollRossProcess"],
  ["mu", "sigma", "theta", "x0"],
  "eyA6bXUgOnNpZ21hIEZsb2F0IDp0aGV0YSBGbG9hdCA6eDAgRmxvYXQgfAoJCXVuY2hlY2tlZENveEluZ2Vyc29sbFJvc3NQcm9jZXNzKG11LCBzaWdtYSwgdGhldGEsIHgwKQoJfQ==",
  function (_mu, _sigma, _theta, _x0) {
    _sigma = _Float_1(_sigma);
    _theta = _Float_1(_theta);
    _x0 = _Float_1(_x0);
    return _uncheckedCoxIngersollRossProcess_4(_mu, _sigma, _theta, _x0);
  },
]]);
