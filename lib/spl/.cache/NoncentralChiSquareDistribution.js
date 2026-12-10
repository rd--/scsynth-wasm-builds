_declareMethodList_3(
  ["@RandomNumberGenerator"],
  "NoncentralChiSquareDistribution",
  [[
    ["noncentralChiSquareDistribution"],
    ["self", "nu", "lambda"],
    "eyA6c2VsZiA6bnUgOmxhbWJkYSB8CgkJKGxhbWJkYSA9IDApLmlmIHsKCQkJKG51ID0gMCkuaWYgewoJCQkJMAoJCQl9IHsKCQkJCXNlbGYuZ2FtbWFEaXN0cmlidXRpb24obnUgLyAyLCAyKQoJCQl9CgkJfSB7CgkJCWxldCByID0gc2VsZi5wb2lzc29uRGlzdHJpYnV0aW9uKGxhbWJkYSAvIDIpOwoJCQkociA+IDApLmlmVHJ1ZSB7CgkJCQlyIDo9IHNlbGYuZ2FtbWFEaXN0cmlidXRpb24ociwgMikKCQkJfTsKCQkJKG51ID4gMCkuaWZUcnVlIHsKCQkJCXIgOj0gciArIHNlbGYuZ2FtbWFEaXN0cmlidXRpb24obnUgLyAyLCAyKQoJCQl9OwoJCQlyCgkJfQoJfQ==",
    sl.annotateFunction(function (_self, _nu, _lambda) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_lambda, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_nu, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _gammaDistribution_3(_self, _solidus_2(_nu, 2n), 2n);
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _r = _poissonDistribution_2(_self, _solidus_2(_lambda, 2n));
          _ifTrue_2(
            _greaterThanSign_2(_r, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _r = _gammaDistribution_3(_self, _r, 2n);
            }, []),
          );
          _ifTrue_2(
            _greaterThanSign_2(_nu, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _r = _plusSign_2(
                _r,
                _gammaDistribution_3(_self, _solidus_2(_nu, 2n), 2n),
              );
            }, []),
          );
          return _r;
        }, []),
      );
    }, ["self", "nu", "lambda"]),
  ]],
);
_declareType_6(
  "NoncentralChiSquareDistribution",
  false,
  "NoncentralChiSquareDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["nu", "lambda"],
  null,
);
_declareMethodList_3(
  ["NoncentralChiSquareDistribution"],
  "NoncentralChiSquareDistribution",
  [[
    ["randomVariate"],
    ["self", "rng", "shape"],
    "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG51ID0gc2VsZi5udTsKCQlsZXQgbGFtYmRhID0gc2VsZi5sYW1iZGE7CgkJewoJCQlybmcubm9uY2VudHJhbENoaVNxdWFyZURpc3RyaWJ1dGlvbihudSwgbGFtYmRhKQoJCX0gISBzaGFwZQoJfQ==",
    sl.annotateFunction(function (_self, _rng, _shape) {
      /* Statements */
      let _nu = _nu_1(_self);
      let _lambda = _lambda_1(_self);
      return _exclamationMark_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _noncentralChiSquareDistribution_3(_rng, _nu, _lambda);
        }, []),
        _shape,
      );
    }, ["self", "rng", "shape"]),
  ]],
);
_declareMethodList_3(["Float", "Symbol"], "NoncentralChiSquareDistribution", [[
  ["NoncentralChiSquareDistribution"],
  ["nu", "lambda"],
  "eyA6bnUgOmxhbWJkYSB8CgkJbmV3Tm9uY2VudHJhbENoaVNxdWFyZURpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhudSwgbGFtYmRhKQoJfQ==",
  sl.annotateFunction(function (_nu, _lambda) {
    /* Statements */
    return _initializeSlots_3(
      _newNoncentralChiSquareDistribution_0(),
      _nu,
      _lambda,
    );
  }, ["nu", "lambda"]),
]]);
