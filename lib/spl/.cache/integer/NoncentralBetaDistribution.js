_declareMethodList_3(["@RandomNumberGenerator"], "NoncentralBetaDistribution", [
  [
    ["noncentralBetaDistribution"],
    ["self", "alpha", "beta", "delta"],
    "eyA6c2VsZiA6YWxwaGEgOmJldGEgOmRlbHRhIHwKCQkoZGVsdGEgPSAwKS5pZiB7CgkJCXNlbGYuYmV0YURpc3RyaWJ1dGlvbihhbHBoYSwgYmV0YSkKCQl9IHsKCQkJbGV0IHggPSBzZWxmLm5vbmNlbnRyYWxDaGlTcXVhcmVEaXN0cmlidXRpb24oMiAqIGFscGhhLCBkZWx0YSk7CgkJCXggLyAoeCArIHNlbGYuZ2FtbWFEaXN0cmlidXRpb24oYmV0YSwgMikpCgkJfQoJfQ==",
    sl.annotateFunction(function (_self, _alpha, _beta, _delta) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_delta, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _betaDistribution_3(_self, _alpha, _beta);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _x = _noncentralChiSquareDistribution_3(
            _self,
            _asterisk_2(2n, _alpha),
            _delta,
          );
          return _solidus_2(
            _x,
            _plusSign_2(_x, _gammaDistribution_3(_self, _beta, 2n)),
          );
        }, []),
      );
    }, ["self", "alpha", "beta", "delta"]),
  ],
]);
_declareType_6(
  "NoncentralBetaDistribution",
  false,
  "NoncentralBetaDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta", "delta"],
  null,
);
_declareMethodList_3(
  ["NoncentralBetaDistribution"],
  "NoncentralBetaDistribution",
  [[
    ["randomVariate"],
    ["self", "rng", "shape"],
    "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgZGVsdGEgPSBzZWxmLmRlbHRhOwoJCXsKCQkJcm5nLm5vbmNlbnRyYWxCZXRhRGlzdHJpYnV0aW9uKGFscGhhLCBiZXRhLCBkZWx0YSkKCQl9ICEgc2hhcGUKCX0=",
    sl.annotateFunction(function (_self, _rng, _shape) {
      /* Statements */
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      let _delta = _delta_1(_self);
      return _exclamationMark_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _noncentralBetaDistribution_4(_rng, _alpha, _beta, _delta);
        }, []),
        _shape,
      );
    }, ["self", "rng", "shape"]),
  ]],
);
_declareMethodList_3(["Float", "Symbol"], "NoncentralBetaDistribution", [[
  ["NoncentralBetaDistribution"],
  ["alpha", "beta", "delta"],
  "eyA6YWxwaGEgOmJldGEgOmRlbHRhIHwKCQluZXdOb25jZW50cmFsQmV0YURpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhhbHBoYSwgYmV0YSwgZGVsdGEpCgl9",
  sl.annotateFunction(function (_alpha, _beta, _delta) {
    /* Statements */
    return _initializeSlots_4(
      _newNoncentralBetaDistribution_0(),
      _alpha,
      _beta,
      _delta,
    );
  }, ["alpha", "beta", "delta"]),
]]);
