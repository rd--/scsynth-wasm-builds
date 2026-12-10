_declareType_6(
  "MultivariateTDistribution",
  false,
  "MultivariateTDistribution",
  ["@Object"],
  ["mu", "sigma", "nu"],
  null,
);
_declareMethodList_3(
  ["MultivariateTDistribution"],
  "MultivariateTDistribution",
  [[
    ["randomVariate"],
    ["self", "r", "shape"],
    "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBrID0gc2VsZi5zaWdtYS5zaXplOwoJCWxldCBbbl0gPSBzaGFwZTsKCQlsZXQgeCA9IENoaVNxdWFyZURpc3RyaWJ1dGlvbihzZWxmLm51KS5yYW5kb21WYXJpYXRlKHIsIHNoYXBlKSAvIHNlbGYubnU7CgkJbGV0IHogPSBNdWx0aW5vcm1hbERpc3RyaWJ1dGlvbihMaXN0KGssIDApLCBzZWxmLnNpZ21hKS5yYW5kb21WYXJpYXRlKHIsIHNoYXBlKTsKCQlbc2VsZi5tdV0gKyAoeiAvIHguc3FydCkKCX0=",
    sl.annotateFunction(function (_self, _r, _shape) {
      /* Statements */
      let _k = _size_1(_sigma_1(_self));
      let __SplVar1 = _assertIsOfSize_2(_shape, 1n);
      let _n = _at_2(__SplVar1, 1n);
      let _x = _solidus_2(
        _randomVariate_3(_ChiSquareDistribution_1(_nu_1(_self)), _r, _shape),
        _nu_1(_self),
      );
      let _z = _randomVariate_3(
        _MultinormalDistribution_2(_List_2(_k, 0n), _sigma_1(_self)),
        _r,
        _shape,
      );
      return _plusSign_2([_mu_1(_self)], _solidus_2(_z, _sqrt_1(_x)));
    }, ["self", "r", "shape"]),
  ]],
);
_declareMethodList_3(["List"], "MultivariateTDistribution", [[
  ["MultivariateTDistribution"],
  ["mu", "sigma", "nu"],
  "eyA6bXUgOnNpZ21hIDpudSB8CgkJbmV3TXVsdGl2YXJpYXRlVERpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhtdSwgc2lnbWEsIG51KQoJfQ==",
  sl.annotateFunction(function (_mu, _sigma, _nu) {
    /* Statements */
    return _initializeSlots_4(
      _newMultivariateTDistribution_0(),
      _mu,
      _sigma,
      _nu,
    );
  }, ["mu", "sigma", "nu"]),
]]);
