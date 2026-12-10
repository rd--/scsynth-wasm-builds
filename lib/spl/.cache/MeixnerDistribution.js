_declareType_6(
  "MeixnerDistribution",
  false,
  "MeixnerDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["a", "b", "m", "d"],
  null,
);
_declareMethodList_3(["MeixnerDistribution"], "MeixnerDistribution", [[
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmE7CgkJbGV0IGIgPSBzZWxmLmI7CgkJbGV0IG0gPSBzZWxmLm07CgkJbGV0IGQgPSBzZWxmLmQ7CgkJbGV0IHAgPSAyIF4gKC0xICsgKDIgKiBkKSk7CgkJbGV0IHEgPSAoYiAvIDIpLmNvcyBeICgyICogZCk7CgkJeyA6eCB8CgkJCWxldCByID0gKHggLSBtKS5JIC8gYTsKCQkJbGV0IHMgPSAocCAqIChiICogKHggLSBtKSAvIGEpLmV4cCAqIHEgKiAoZCAtIHIpLmdhbW1hICogKGQgKyByKS5nYW1tYSk7CgkJCWxldCB0ID0gKGEucGkgKiAoMiAqIGQpLmdhbW1hKTsKCQkJKHMgLyB0KS5yZWFsCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _a_1(_self);
    let _b = _b_1(_self);
    let _m = _m_1(_self);
    let _d = _d_1(_self);
    let _p = _circumflexAccent_2(2n, _plusSign_2(-1n, _asterisk_2(2n, _d)));
    let _q = _circumflexAccent_2(
      _cos_1(_solidus_2(_b, 2n)),
      _asterisk_2(2n, _d),
    );
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _r = _solidus_2(_I_1(_hyphenMinus_2(_x, _m)), _a);
      let _s = _asterisk_2(
        _asterisk_2(
          _asterisk_2(
            _asterisk_2(
              _p,
              _exp_1(_solidus_2(_asterisk_2(_b, _hyphenMinus_2(_x, _m)), _a)),
            ),
            _q,
          ),
          _gamma_1(_hyphenMinus_2(_d, _r)),
        ),
        _gamma_1(_plusSign_2(_d, _r)),
      );
      let _t = _asterisk_2(_pi_1(_a), _gamma_1(_asterisk_2(2n, _d)));
      return _real_1(_solidus_2(_s, _t));
    }, ["x"]);
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "MeixnerDistribution", [[
  ["MeixnerDistribution"],
  ["a", "b", "m", "d"],
  "eyA6YSA6YiA6bSA6ZCB8CgkJbmV3TWVpeG5lckRpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhhLCBiLCBtLCBkKQoJfQ==",
  sl.annotateFunction(function (_a, _b, _m, _d) {
    /* Statements */
    return _initializeSlots_5(_newMeixnerDistribution_0(), _a, _b, _m, _d);
  }, ["a", "b", "m", "d"]),
]]);
