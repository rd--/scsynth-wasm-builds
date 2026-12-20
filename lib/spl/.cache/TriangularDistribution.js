_declareMethodList_3(["@RandomNumberGenerator"], "TriangularDistribution", [[
  ["triangularDistribution"],
  ["self", "min", "max", "c"],
  "eyA6c2VsZiA6bWluIDptYXggOmMgfAoJCWxldCB1ID0gc2VsZi5uZXh0UmFuZG9tRmxvYXQ7CgkJKHUgPCAoKGMgLSBtaW4pIC8gKG1heCAtIG1pbikpKS5pZiB7CgkJCW1pbiArICh1ICogKG1heCAtIG1pbikgKiAoYyAtIG1pbikpLnNxcnQKCQl9IHsKCQkJbWF4IC0gKCgxIC0gdSkgKiAobWF4IC0gbWluKSAqIChtYXggLSBjKSkuc3FydAoJCX0KCX0=",
  function (_self, _min, _max, _c) {
    let _u = _nextRandomFloat_1(_self);
    return _if_3(
      _lessThanSign_2(
        _u,
        _solidus_2(_hyphenMinus_2(_c, _min), _hyphenMinus_2(_max, _min)),
      ),
      function () {
        return _plusSign_2(
          _min,
          _sqrt_1(
            _asterisk_2(
              _asterisk_2(_u, _hyphenMinus_2(_max, _min)),
              _hyphenMinus_2(_c, _min),
            ),
          ),
        );
      },
      function () {
        return _hyphenMinus_2(
          _max,
          _sqrt_1(
            _asterisk_2(
              _asterisk_2(_hyphenMinus_2(1n, _u), _hyphenMinus_2(_max, _min)),
              _hyphenMinus_2(_max, _c),
            ),
          ),
        );
      },
    );
  },
]]);
_declareType_6(
  "TriangularDistribution",
  false,
  "TriangularDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["i", "c"],
  null,
);
_declareMethodList_3(["TriangularDistribution"], "TriangularDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmkubWluOwoJCWxldCBiID0gc2VsZi5pLm1heDsKCQlsZXQgYyA9IHNlbGYuYzsKCQl7IDp4IHwKCQkJKHggPD0gYSkuaWYgewoJCQkJMAoJCQl9IHsKCQkJCSh4IDw9IGMpLmlmIHsKCQkJCQkoeCAtIGEpICogKHggLSBhKSAvICgoYiAtIGEpICogKGMgLSBhKSkKCQkJCX0gewoJCQkJCSh4IDwgYikuaWYgewoJCQkJCQkxIC0gKChiIC0geCkgKiAoYiAtIHgpIC8gKChiIC0gYSkgKiAoYiAtIGMpKSkKCQkJCQl9IHsKCQkJCQkJMQoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCX0=",
  function (_self) {
    let _a = _min_1(_i_1(_self));
    let _b = _max_1(_i_1(_self));
    let _c = _c_1(_self);
    return function (_x) {
      return _if_3(_lessThanSignEqualsSign_2(_x, _a), function () {
        return 0n;
      }, function () {
        return _if_3(_lessThanSignEqualsSign_2(_x, _c), function () {
          return _solidus_2(
            _asterisk_2(_hyphenMinus_2(_x, _a), _hyphenMinus_2(_x, _a)),
            _asterisk_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_c, _a)),
          );
        }, function () {
          return _if_3(_lessThanSign_2(_x, _b), function () {
            return _hyphenMinus_2(
              1n,
              _solidus_2(
                _asterisk_2(_hyphenMinus_2(_b, _x), _hyphenMinus_2(_b, _x)),
                _asterisk_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_b, _c)),
              ),
            );
          }, function () {
            return 1n;
          });
        });
      });
    };
  },
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmkubWluOwoJCWxldCBiID0gc2VsZi5pLm1heDsKCQlsZXQgYyA9IHNlbGYuYzsKCQl7IDp4IHwKCQkJKGEgPD0geCAmIHsgeCA8PSBjIH0pLmlmIHsKCQkJCTIgKiAoeCAtIGEpIC8gKChiIC0gYSkgKiAoYyAtIGEpKQoJCQl9IHsKCQkJCShjIDwgeCAmIHsgeCA8PSBiIH0pLmlmIHsKCQkJCQkyICogKGIgLSB4KSAvICgoYiAtIGEpICogKGIgLSBjKSkKCQkJCX0gewoJCQkJCTAKCQkJCX0KCQkJfQoJCX0KCX0=",
  function (_self) {
    let _a = _min_1(_i_1(_self));
    let _b = _max_1(_i_1(_self));
    let _c = _c_1(_self);
    return function (_x) {
      return _if_3(
        _ampersand_2(_lessThanSignEqualsSign_2(_a, _x), function () {
          return _lessThanSignEqualsSign_2(_x, _c);
        }),
        function () {
          return _solidus_2(
            _asterisk_2(2n, _hyphenMinus_2(_x, _a)),
            _asterisk_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_c, _a)),
          );
        },
        function () {
          return _if_3(
            _ampersand_2(_lessThanSign_2(_c, _x), function () {
              return _lessThanSignEqualsSign_2(_x, _b);
            }),
            function () {
              return _solidus_2(
                _asterisk_2(2n, _hyphenMinus_2(_b, _x)),
                _asterisk_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_b, _c)),
              );
            },
            function () {
              return 0n;
            },
          );
        },
      );
    };
  },
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGEgPSBzZWxmLmkubWluOwoJCWxldCBiID0gc2VsZi5pLm1heDsKCQlsZXQgYyA9IHNlbGYuYzsKCQl7CgkJCXJuZy50cmlhbmd1bGFyRGlzdHJpYnV0aW9uKGEsIGIsIGMpCgkJfSAhIHNoYXBlCgl9",
  function (_self, _rng, _shape) {
    let _a = _min_1(_i_1(_self));
    let _b = _max_1(_i_1(_self));
    let _c = _c_1(_self);
    return _exclamationMark_2(function () {
      return _triangularDistribution_4(_rng, _a, _b, _c);
    }, _shape);
  },
]]);
_declareMethodList_3(["Interval"], "TriangularDistribution", [[
  ["TriangularDistribution"],
  ["m", "c"],
  "eyA6bSA6YyB8CgkJbmV3VHJpYW5ndWxhckRpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhtLCBjKQoJfQ==",
  function (_m, _c) {
    return _initializeSlots_3(_newTriangularDistribution_0(), _m, _c);
  },
]]);
