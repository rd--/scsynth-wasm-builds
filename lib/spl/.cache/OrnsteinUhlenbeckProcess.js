_declareType_6(
  "OrnsteinUhlenbeckProcess",
  false,
  "OrnsteinUhlenbeckProcess",
  ["@Object"],
  ["mu", "sigma", "theta", "x0"],
  "Float",
);
_declareMethodList_3(["OrnsteinUhlenbeckProcess"], "OrnsteinUhlenbeckProcess", [
  [
    ["randomFunction"],
    ["self", "r", "t", "n"],
    "eyA6c2VsZiA6ciA6dCA6biB8CgkJbGV0IGEgPSB7IDp5IDp0IHwKCQkJc2VsZi50aGV0YSAqIChzZWxmLm11IC0geSkKCQl9OwoJCWxldCBiID0geyA6eSA6dCB8CgkJCXNlbGYuc2lnbWEKCQl9OwoJCVRlbXBvcmFsRGF0YSgKCQkJewoJCQkJbGV0IHgwID0gc2VsZi54MDsKCQkJCXgwLmlmTmlsIHsKCQkJCQl4MCA6PSByLm5vcm1hbERpc3RyaWJ1dGlvbihzZWxmLm11LCBzZWxmLnNpZ21hIC8gKDIuMCAqIHNlbGYudGhldGEpLnNxcnQpCgkJCQl9OwoJCQkJci5ldWxlck1hcnV5YW1hTWV0aG9kKGEvMiwgYi8yLCB0LCB4MCkudHJhbnNwb3NlCgkJCX0gISBuCgkJKQoJfQ==",
    sl.annotateFunction(function (_self, _r, _t, _n) {
      /* Statements */
      let _a_2 = sl.annotateFunction(function (_y, _t) {
        /* Statements */
        return _asterisk_2(_theta_1(_self), _hyphenMinus_2(_mu_1(_self), _y));
      }, ["y", "t"]);
      sl.splArityCheck(_a_2, 2, "Initializer: _a_2");
      let _b_2 = sl.annotateFunction(function (_y, _t) {
        /* Statements */
        return _sigma_1(_self);
      }, ["y", "t"]);
      sl.splArityCheck(_b_2, 2, "Initializer: _b_2");
      return _TemporalData_1(
        _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _x0 = _x0_1(_self);
            _ifNil_2(
              _x0,
              sl.annotateFunction(function () {
                /* Statements */
                return _x0 = _normalDistribution_3(
                  _r,
                  _mu_1(_self),
                  _solidus_2(
                    _sigma_1(_self),
                    _sqrt_1(_asterisk_2(2.0, _theta_1(_self))),
                  ),
                );
              }, []),
            );
            return _transpose_1(
              _eulerMaruyamaMethod_5(_r, _a_2, _b_2, _t, _x0),
            );
          }, []),
          _n,
        ),
      );
    }, ["self", "r", "t", "n"]),
  ],
]);
_declareMethodList_3(["Float"], "OrnsteinUhlenbeckProcess", [[
  ["OrnsteinUhlenbeckProcess"],
  ["mu", "sigma", "theta"],
  "eyA6bXUgOnNpZ21hIDp0aGV0YSB8CgkJT3Juc3RlaW5VaGxlbmJlY2tQcm9jZXNzKG11LCBzaWdtYSwgdGhldGEsIG5pbCkKCX0=",
  sl.annotateFunction(function (_mu, _sigma, _theta) {
    /* Statements */
    return _OrnsteinUhlenbeckProcess_4(_mu, _sigma, _theta, null);
  }, ["mu", "sigma", "theta"]),
], [
  ["OrnsteinUhlenbeckProcess"],
  ["mu", "sigma", "theta", "x0"],
  "eyA6bXUgOnNpZ21hIDp0aGV0YSA6eDAgfAoJCXVuY2hlY2tlZE9ybnN0ZWluVWhsZW5iZWNrUHJvY2VzcyhtdSwgc2lnbWEsIHRoZXRhLCB4MCkKCX0=",
  sl.annotateFunction(function (_mu, _sigma, _theta, _x0) {
    /* Statements */
    return _uncheckedOrnsteinUhlenbeckProcess_4(_mu, _sigma, _theta, _x0);
  }, ["mu", "sigma", "theta", "x0"]),
]]);
