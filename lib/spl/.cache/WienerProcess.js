_declareType_6("WienerProcess", false, "WienerProcess", ["@Object"], [
  "mu",
  "sigma",
], "Float");
_declareMethodList_3(["WienerProcess"], "WienerProcess", [[
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBhID0geyA6eSA6dCB8IG11IH07CgkJbGV0IGIgPSB7IDp5IDp0IHwgc2lnbWEgfTsKCQlUZW1wb3JhbERhdGEoCgkJCXsKCQkJCXIuZXVsZXJNYXJ1eWFtYU1ldGhvZChhLzIsIGIvMiwgdCwgMC4wKS50cmFuc3Bvc2UKCQkJfSAhIG4KCQkpCgl9",
  function (_self, _r, _t, _n) {
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _a_2 = function (_y, _t) {
      return _mu;
    };
    sl.splArityCheck(
      _a_2,
      2,
      "Initializer: _a_2",
    );
    let _b_2 = function (_y, _t) {
      return _sigma;
    };
    sl.splArityCheck(
      _b_2,
      2,
      "Initializer: _b_2",
    );
    return _TemporalData_1(_exclamationMark_2(function () {
      return _transpose_1(_eulerMaruyamaMethod_5(_r, _a_2, _b_2, _t, 0.0));
    }, _n));
  },
]]);
_declareMethodList_3(["Float"], "WienerProcess", [[
  ["WienerProcess"],
  ["mu", "sigma"],
  "eyA6bXUgOnNpZ21hIEZsb2F0IHwKCQl1bmNoZWNrZWRXaWVuZXJQcm9jZXNzKG11LCBzaWdtYSkKCX0=",
  function (_mu, _sigma) {
    _sigma = _Float_1(_sigma);
    return _uncheckedWienerProcess_2(_mu, _sigma);
  },
]]);
