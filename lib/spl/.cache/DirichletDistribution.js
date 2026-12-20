_declareType_6(
  "DirichletDistribution",
  false,
  "DirichletDistribution",
  ["@Object"],
  ["alpha"],
  null,
);
_declareMethodList_3(["DirichletDistribution"], "DirichletDistribution", [[
  ["betaDistributions"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgayA9IGFscGhhLnNpemUgLSAxTDsKCQlsZXQgciA9IExpc3QoaywgYWxwaGEubGFzdCk7CgkJKGsgLSAxTCkuZG93blRvRG8oMUwpIHsgOmkgfAoJCQlyW2ldIDo9IHJbaSArIDFMXSArIGFscGhhW2kgKyAxTF0KCQl9OwoJCTFMLnRvKGspLmNvbGxlY3QgeyA6aSB8CgkJCUJldGFEaXN0cmlidXRpb24oYWxwaGFbaV0sIHJbaV0pCgkJfQoJfQ==",
  function (_self) {
    let _alpha = _alpha_1(_self);
    let _k = _hyphenMinus_2(_size_1(_alpha), 1n);
    let _r = _List_2(_k, _last_1(_alpha));
    _downToDo_3(_hyphenMinus_2(_k, 1n), 1n, function (_i) {
      return _putInPlace_3(
        _r,
        _i,
        _plusSign_2(
          _at_2(_r, _plusSign_2(_i, 1n)),
          _at_2(_alpha, _plusSign_2(_i, 1n)),
        ),
      );
    });
    return _collect_2(_to_2(1n, _k), function (_i) {
      return _BetaDistribution_2(_at_2(_alpha, _i), _at_2(_r, _i));
    });
  },
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgayA9IGFscGhhLnNpemU7CgkJbGV0IGIgPSBhbHBoYS5nYW1tYS5wcm9kdWN0IC8gYWxwaGEuc3VtLmdhbW1hOwoJCXsgOnggfAoJCQkoeC5zdW0gPiAxLjApLmlmIHsKCQkJCTAuMAoJCQl9IHsKCQkJCTFMLnRvKGsgLSAxTCkuY29sbGVjdCB7IDppIHwKCQkJCQl4W2ldIF4gKGFscGhhW2ldIC0gMS4wKQoJCQkJfS5wcm9kdWN0ICogKCgxLjAgLSB4LnN1bSkgXiAoYWxwaGFba10gLSAxLjApKSAvIGIKCQkJfQoJCX0KCX0=",
  function (_self) {
    let _alpha = _alpha_1(_self);
    let _k = _size_1(_alpha);
    let _b = _solidus_2(_product_1(_gamma_1(_alpha)), _gamma_1(_sum_1(_alpha)));
    return function (_x) {
      return _if_3(_greaterThanSign_2(_sum_1(_x), 1.0), function () {
        return 0.0;
      }, function () {
        return _solidus_2(
          _asterisk_2(
            _product_1(
              _collect_2(_to_2(1n, _hyphenMinus_2(_k, 1n)), function (_i) {
                return _circumflexAccent_2(
                  _at_2(_x, _i),
                  _hyphenMinus_2(_at_2(_alpha, _i), 1.0),
                );
              }),
            ),
            _circumflexAccent_2(
              _hyphenMinus_2(1.0, _sum_1(_x)),
              _hyphenMinus_2(_at_2(_alpha, _k), 1.0),
            ),
          ),
          _b,
        );
      });
    };
  },
], [
  ["randomVariate"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBiID0gc2VsZi5iZXRhRGlzdHJpYnV0aW9uczsKCQlsZXQgayA9IGIuc2l6ZTsKCQl7CgkJCWxldCBzID0gTGlzdChrLCAwKTsKCQkJbGV0IHogPSAxLjA7CgkJCTFMLnRvRG8oaykgeyA6aSB8CgkJCQlsZXQgeCA9IGJbaV0ucmFuZG9tVmFyaWF0ZShyLCBbXSk7CgkJCQlzW2ldIDo9IHogKiB4OwoJCQkJeiA6PSB6ICogKDEuMCAtIHgpCgkJCX07CgkJCXNba10gOj0gejsKCQkJcwoJCX0gISBzaGFwZQoJfQ==",
  function (_self, _r, _shape) {
    let _b = _betaDistributions_1(_self);
    let _k = _size_1(_b);
    return _exclamationMark_2(function () {
      let _s = _List_2(_k, 0n);
      let _z = 1.0;
      _toDo_3(1n, _k, function (_i) {
        let _x = _randomVariate_3(_at_2(_b, _i), _r, []);
        _putInPlace_3(_s, _i, _asterisk_2(_z, _x));
        return _z = _asterisk_2(_z, _hyphenMinus_2(1.0, _x));
      });
      _putInPlace_3(_s, _k, _z);
      return _s;
    }, _shape);
  },
]]);
_declareMethodList_3(["List"], "DirichletDistribution", [[
  ["DirichletDistribution"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3RGlyaWNobGV0RGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKHNlbGYpCgl9",
  function (_self) {
    return _initializeSlots_2(_newDirichletDistribution_0(), _self);
  },
]]);
