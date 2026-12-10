_declareType_6(
  "LogNormalDistribution",
  false,
  "LogNormalDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma"],
  null,
);
_declareMethodList_3(["LogNormalDistribution"], "LogNormalDistribution", [[
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCXsgOnggfAoJCQkoeCA+IDAgJiB7IHguaXNGaW5pdGUgfSkuaWYgewoJCQkJbGV0IGQgPSAoeC5sb2cgLSBtdSkgLyBzaWdtYTsKCQkJCSgtMC41ICogZCAqIGQpLmV4cCAvICh4ICogMi5waS5zcXJ0ICogc2lnbWEpCgkJCX0gewoJCQkJMC4wCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _greaterThanSign_2(_x, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _isFinite_1(_x);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          let _d = _solidus_2(_hyphenMinus_2(_log_1(_x), _mu), _sigma);
          return _solidus_2(
            _exp_1(_asterisk_2(_asterisk_2(-0.5, _d), _d)),
            _asterisk_2(_asterisk_2(_x, _sqrt_1(_pi_1(2n))), _sigma),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCXsKCQkJcm5nLm5vcm1hbERpc3RyaWJ1dGlvbihtdSwgc2lnbWEpLmV4cAoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exp_1(_normalDistribution_3(_rng, _mu, _sigma));
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "LogNormalDistribution", [[
  ["LogNormalDistribution"],
  ["mu", "sigma"],
  "eyA6bXUgOnNpZ21hIHwKCQluZXdMb2dOb3JtYWxEaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMobXUsIHNpZ21hKQoJfQ==",
  sl.annotateFunction(function (_mu, _sigma) {
    /* Statements */
    return _initializeSlots_3(_newLogNormalDistribution_0(), _mu, _sigma);
  }, ["mu", "sigma"]),
]]);
