_declareMethodList_3(
  ["@RandomNumberGenerator"],
  "DiscreteUniformDistribution",
  [[
    ["discreteUniformDistribution"],
    ["self", "a", "b"],
    "eyA6c2VsZiA6YSA6YiB8CgkJbGV0IHUgPSBhLmlzTGlzdC5pZiB7CgkJCXsgc2VsZi5uZXh0UmFuZG9tRmxvYXQgfSAhIGEuc2l6ZQoJCX0gewoJCQlzZWxmLm5leHRSYW5kb21GbG9hdAoJCX07CgkJKHUgKiAoYiAtIGEgKyAxKSArIGEpLmZsb29yCgl9",
    sl.annotateFunction(function (_self, _a, _b) {
      /* Statements */
      let _u = _if_3(
        _isList_1(_a),
        sl.annotateFunction(function () {
          /* Statements */
          return _exclamationMark_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _nextRandomFloat_1(_self);
            }, []),
            _size_1(_a),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _nextRandomFloat_1(_self);
        }, []),
      );
      return _floor_1(
        _plusSign_2(
          _asterisk_2(_u, _plusSign_2(_hyphenMinus_2(_b, _a), 1n)),
          _a,
        ),
      );
    }, ["self", "a", "b"]),
  ]],
);
_declareType_6(
  "DiscreteUniformDistribution",
  false,
  "DiscreteUniformDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["a", "b"],
  null,
);
_declareMethodList_3(
  ["DiscreteUniformDistribution"],
  "DiscreteUniformDistribution",
  [[
    ["randomVariate"],
    ["self", "r", "shape"],
    "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCXsKCQkJci5kaXNjcmV0ZVVuaWZvcm1EaXN0cmlidXRpb24oc2VsZi5hLCBzZWxmLmIpCgkJfSAhIHNoYXBlCgl9",
    sl.annotateFunction(function (_self, _r, _shape) {
      /* Statements */
      return _exclamationMark_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _discreteUniformDistribution_3(_r, _a_1(_self), _b_1(_self));
        }, []),
        _shape,
      );
    }, ["self", "r", "shape"]),
  ]],
);
_declareMethodList_3(["List"], "DiscreteUniformDistribution", [[
  ["DiscreteUniformDistribution"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYuaXNWZWN0b3IuaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYudHJhbnNwb3NlCgkJfTsKCQluZXdEaXNjcmV0ZVVuaWZvcm1EaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMoYSwgYikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(
      _if_3(
        _isVector_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _self;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _transpose_1(_self);
        }, []),
      ),
      2n,
    );
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    return _initializeSlots_3(_newDiscreteUniformDistribution_0(), _a, _b);
  }, ["self"]),
]]);
