_declareType_6(
  "MultinormalDistribution",
  false,
  "MultinormalDistribution",
  ["@Object", "@Store"],
  ["mu", "sigma"],
  null,
);
_declareMethodList_3(["MultinormalDistribution"], "MultinormalDistribution", [[
  ["randomVariate"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBtdSA9IHNlbGYubXU7CgkJbGV0IHNpZ21hID0gc2VsZi5zaWdtYTsKCQlsZXQgayA9IG11LnNpemU7CgkJbGV0IG4gPSBOb3JtYWxEaXN0cmlidXRpb24oMCwgMSk7CgkJbGV0IGMgPSBzaWdtYS5jaG9sZXNreURlY29tcG9zaXRpb247CgkJewoJCQlsZXQgdCA9IG4ucmFuZG9tVmFyaWF0ZShyLCBba10pOwoJCQlsZXQgeiA9IExpc3QoaywgMCk7CgkJCTEudG9EbyhrKSB7IDppIHwKCQkJCTEudG9EbyhpKSB7IDpqIHwKCQkJCQl6W2ldIDo9IHpbaV0gKyAoY1tpXVtqXSAqIHRbal0pCgkJCQl9OwoJCQkJeltpXSA6PSB6W2ldICsgbXVbaV0KCQkJfTsKCQkJegoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _k = _size_1(_mu);
    let _n = _NormalDistribution_2(0n, 1n);
    let _c = _choleskyDecomposition_1(_sigma);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _t = _randomVariate_3(_n, _r, [_k]);
        let _z = _List_2(_k, 0n);
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            _toDo_3(
              1n,
              _i,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _putInPlace_3(
                  _z,
                  _i,
                  _plusSign_2(
                    _at_2(_z, _i),
                    _asterisk_2(_at_2(_at_2(_c, _i), _j), _at_2(_t, _j)),
                  ),
                );
              }, ["j"]),
            );
            return _putInPlace_3(
              _z,
              _i,
              _plusSign_2(_at_2(_z, _i), _at_2(_mu, _i)),
            );
          }, ["i"]),
        );
        return _z;
      }, []),
      _shape,
    );
  }, ["self", "r", "shape"]),
]]);
_declareMethodList_3(["List"], "MultinormalDistribution", [[
  ["BinormalDistribution"],
  ["mu", "sigma", "rho"],
  "eyA6bXUgOnNpZ21hIDpyaG8gfAoJCWxldCBbaSwgal0gPSBzaWdtYTsKCQlNdWx0aW5vcm1hbERpc3RyaWJ1dGlvbigKCQkJbXUsCgkJCVsKCQkJCVtpICogaSwgcmhvICogaSAqIGpdLAoJCQkJW3JobyAqIGkgKiBqLCBqICogal0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_mu, _sigma, _rho) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_sigma, 2n);
    let _i = _at_2(__SplVar1, 1n);
    let _j = _at_2(__SplVar1, 2n);
    return _MultinormalDistribution_2(_mu, [[
      _asterisk_2(_i, _i),
      _asterisk_2(_asterisk_2(_rho, _i), _j),
    ], [_asterisk_2(_asterisk_2(_rho, _i), _j), _asterisk_2(_j, _j)]]);
  }, ["mu", "sigma", "rho"]),
], [
  ["MultinormalDistribution"],
  ["mu", "sigma"],
  "eyA6bXUgOnNpZ21hIHwKCQluZXdNdWx0aW5vcm1hbERpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhtdSwgc2lnbWEpCgl9",
  sl.annotateFunction(function (_mu, _sigma) {
    /* Statements */
    return _initializeSlots_3(_newMultinormalDistribution_0(), _mu, _sigma);
  }, ["mu", "sigma"]),
]]);
