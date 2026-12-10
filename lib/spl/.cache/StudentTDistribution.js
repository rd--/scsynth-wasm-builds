_declareMethodList_3(["@RandomNumberGenerator"], "StudentTDistribution", [[
  ["studentTDistribution"],
  ["self", "mu", "sigma", "nu"],
  "eyA6c2VsZiA6bXUgOnNpZ21hIDpudSB8CgkJbGV0IGdhbW1hID0gc2VsZi5nYW1tYURpc3RyaWJ1dGlvbigwLjUgKiBudSwgMC41KTsKCQlzZWxmLm5vcm1hbERpc3RyaWJ1dGlvbigKCQkJbXUsCgkJCXNpZ21hICogKG51IC8gZ2FtbWEpLnNxcnQKCQkpCgl9",
  sl.annotateFunction(function (_self, _mu, _sigma, _nu) {
    /* Statements */
    let _gamma = _gammaDistribution_3(_self, _asterisk_2(0.5, _nu), 0.5);
    return _normalDistribution_3(
      _self,
      _mu,
      _asterisk_2(_sigma, _sqrt_1(_solidus_2(_nu, _gamma))),
    );
  }, ["self", "mu", "sigma", "nu"]),
]]);
_declareType_6(
  "StudentTDistribution",
  false,
  "StudentTDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma", "nu"],
  null,
);
_declareMethodList_3(["StudentTDistribution"], "StudentTDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBudSA9IHNlbGYubnU7CgkJeyA6eCB8CgkJCWxldCBhID0gc2lnbWEuc3F1YXJlICogbnU7CgkJCWxldCBiID0gKHggLSBtdSkuc3F1YXJlOwoJCQlsZXQgdCA9IGEgLyAoYSArIGIpOwoJCQlsZXQgciA9ICgxIC8gMikgKiB0LmJldGFSZWd1bGFyaXplZChudSAvIDIsIDEgLyAyKTsKCQkJKHggPD0gbXUpLmlmIHsKCQkJCXIKCQkJfSB7CgkJCQkxIC0gcgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _nu = _nu_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _a = _asterisk_2(_square_1(_sigma), _nu);
      let _b = _square_1(_hyphenMinus_2(_x, _mu));
      let _t = _solidus_2(_a, _plusSign_2(_a, _b));
      let _r = _asterisk_2(
        _solidus_2(1n, 2n),
        _betaRegularized_3(_t, _solidus_2(_nu, 2n), _solidus_2(1n, 2n)),
      );
      return _if_3(
        _lessThanSignEqualsSign_2(_x, _mu),
        sl.annotateFunction(function () {
          /* Statements */
          return _r;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(1n, _r);
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubnUgPiAxKS5pZiB7CgkJCXNlbGYubXUKCQl9IHsKCQkJTmFOCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_nu_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _mu_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
    );
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
], [
  ["mode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBudSA9IHNlbGYubnU7CgkJeyA6eCB8CgkJCWxldCBkID0gKHggLSBtdSkuc3F1YXJlIC8gc2lnbWEuc3F1YXJlOwoJCQkoKG51IC8gKGQgKyBudSkpIF4gKChudSArIDEpIC8gMikpCgkJCS8KCQkJKHNpZ21hICogbnUuc3FydCAqIChudSAvIDIpLmJldGEoMSAvIDIpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _nu = _nu_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _d = _solidus_2(
        _square_1(_hyphenMinus_2(_x, _mu)),
        _square_1(_sigma),
      );
      return _solidus_2(
        _circumflexAccent_2(
          _solidus_2(_nu, _plusSign_2(_d, _nu)),
          _solidus_2(_plusSign_2(_nu, 1n), 2n),
        ),
        _asterisk_2(
          _asterisk_2(_sigma, _sqrt_1(_nu)),
          _beta_2(_solidus_2(_nu, 2n), _solidus_2(1n, 2n)),
        ),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBudSA9IHNlbGYubnU7CgkJewoJCQlybmcuc3R1ZGVudFREaXN0cmlidXRpb24obXUsIHNpZ21hLCBudSkKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _nu = _nu_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _studentTDistribution_4(_rng, _mu, _sigma, _nu);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubnUgPiAzKS5pZiB7CgkJCTAKCQl9IHsKCQkJTmFOCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_nu_1(_self), 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
    );
  }, ["self"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG51ID0gc2VsZi5udTsKCQkobnUgPiAyKS5pZiB7CgkJCW51IC8gKG51IC0gMikKCQl9IHsKCQkJKG51ID4gMSkuaWYgewoJCQkJSW5maW5pdHkKCQkJfSB7CgkJCQlOYU4KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _nu = _nu_1(_self);
    return _if_3(
      _greaterThanSign_2(_nu, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_nu, _hyphenMinus_2(_nu, 2n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_nu, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return Infinity;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return NaN;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "StudentTDistribution", [[
  ["StudentTDistribution"],
  ["mu", "sigma", "nu"],
  "eyA6bXUgOnNpZ21hIDpudSB8CgkJbmV3U3R1ZGVudFREaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMobXUsIHNpZ21hLCBudSkKCX0=",
  sl.annotateFunction(function (_mu, _sigma, _nu) {
    /* Statements */
    return _initializeSlots_4(_newStudentTDistribution_0(), _mu, _sigma, _nu);
  }, ["mu", "sigma", "nu"]),
]]);
