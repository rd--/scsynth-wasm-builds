_declareMethodList_3(["@RandomNumberGenerator"], "SkewNormalDistribution", [[
  ["skewNormalDistribution"],
  ["self", "mu", "sigma", "alpha"],
  "eyA6c2VsZiA6bXUgOnNpZ21hIDphbHBoYSB8CgkJbGV0IGYgPSB7IDp4IHwgeCAqIHNpZ21hICsgbXUgfTsKCQlsZXQgdTEgPSBzZWxmLm5vcm1hbERpc3RyaWJ1dGlvbigwLCAxKTsKCQkoYWxwaGEgPSAwKS5pZiB7CgkJCWYodTEpCgkJfSB7CgkJCWxldCB1MiA9IHNlbGYubm9ybWFsRGlzdHJpYnV0aW9uKDAsIDEpOwoJCQlsZXQgW3UsIHZdID0gW3UxLm1heCh1MiksIHUxLm1pbih1MildOwoJCQkoYWxwaGEgPSAtMSkuaWYgewoJCQkJZih2KQoJCQl9IHsKCQkJCShhbHBoYSA9IDEpLmlmIHsKCQkJCQlmKHUpCgkJCQl9IHsKCQkJCQlmKAoJCQkJCQkoKCgxICsgYWxwaGEpICogdSkgKyAoKDEgLSBhbHBoYSkgKiB2KSkKCQkJCQkJLwoJCQkJCQkoKDEgKyAoYWxwaGEgKiBhbHBoYSkpLnNxcnQgKiAyLnNxcnQpCgkJCQkJKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _mu, _sigma, _alpha) {
    /* Statements */
    let _f_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      return _plusSign_2(_asterisk_2(_x, _sigma), _mu);
    }, ["x"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    let _u1 = _normalDistribution_3(_self, 0n, 1n);
    return _if_3(
      _equalsSign_2(_alpha, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1(_u1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _u2 = _normalDistribution_3(_self, 0n, 1n);
        let __SplVar1 = _assertIsOfSize_2(
          [_max_2(_u1, _u2), _min_2(_u1, _u2)],
          2n,
        );
        let _u = _at_2(__SplVar1, 1n);
        let _v = _at_2(__SplVar1, 2n);
        return _if_3(
          _equalsSign_2(_alpha, -1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _f_1(_v);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_alpha, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(_u);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(
                  _solidus_2(
                    _plusSign_2(
                      _asterisk_2(_plusSign_2(1n, _alpha), _u),
                      _asterisk_2(_hyphenMinus_2(1n, _alpha), _v),
                    ),
                    _asterisk_2(
                      _sqrt_1(_plusSign_2(1n, _asterisk_2(_alpha, _alpha))),
                      _sqrt_1(2n),
                    ),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "mu", "sigma", "alpha"]),
]]);
_declareType_6(
  "SkewNormalDistribution",
  false,
  "SkewNormalDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma", "alpha"],
  null,
);
_declareMethodList_3(["SkewNormalDistribution"], "SkewNormalDistribution", [[
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBhbHBoYSA9IHNlbGYuYWxwaGE7CgkJeyA6eCB8CgkJCSgoKHggLSBtdSkuc3F1YXJlIC8gKDIgKiBzaWdtYS5zcXVhcmUpKS4tLmV4cCAqICgoYWxwaGEgKiAoeCAtIG11KSkgLyAoMi5zcXJ0ICogc2lnbWEpKS4tLmVyZmMpIC8gKDIucGkuc3FydCAqIHNpZ21hKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _alpha = _alpha_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _asterisk_2(
          _exp_1(
            _hyphenMinus_1(
              _solidus_2(
                _square_1(_hyphenMinus_2(_x, _mu)),
                _asterisk_2(2n, _square_1(_sigma)),
              ),
            ),
          ),
          _erfc_1(
            _hyphenMinus_1(
              _solidus_2(
                _asterisk_2(_alpha, _hyphenMinus_2(_x, _mu)),
                _asterisk_2(_sqrt_1(2n), _sigma),
              ),
            ),
          ),
        ),
        _asterisk_2(_sqrt_1(_pi_1(2n)), _sigma),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBhbHBoYSA9IHNlbGYuYWxwaGE7CgkJewoJCQlybmcuc2tld05vcm1hbERpc3RyaWJ1dGlvbihtdSwgc2lnbWEsIGFscGhhKQoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _alpha = _alpha_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _skewNormalDistribution_4(_rng, _mu, _sigma, _alpha);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "SkewNormalDistribution", [[
  ["SkewNormalDistribution"],
  ["mu", "sigma", "alpha"],
  "eyA6bXUgOnNpZ21hIDphbHBoYSB8CgkJbmV3U2tld05vcm1hbERpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhtdSwgc2lnbWEsIGFscGhhKQoJfQ==",
  sl.annotateFunction(function (_mu, _sigma, _alpha) {
    /* Statements */
    return _initializeSlots_4(
      _newSkewNormalDistribution_0(),
      _mu,
      _sigma,
      _alpha,
    );
  }, ["mu", "sigma", "alpha"]),
]]);
