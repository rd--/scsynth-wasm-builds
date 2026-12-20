/*  Requires: LibraryItem  */

_declareMethodList_3(["Integer"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisA001317"],
  ["n"],
  "eyA6biB8CgkJeyA6eCB8CgkJCXguYml0WG9yKHguYml0U2hpZnRMZWZ0KDFMKSkKCQl9Lml0ZXJhdGUoMUwsIG4pCgl9",
  function (_n) {
    return _iterate_3(
      function (_x) {
        return _bitXor_2(_x, _bitShiftLeft_2(_x, 1n));
      },
      1n,
      _n,
    );
  },
], [
  ["oeisA003961"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAxTCkuaWYgewoJCQkxTAoJCX0gewoJCQluLmlzUHJpbWUuaWYgewoJCQkJKG4ucHJpbWVQaSArIDFMKS5wcmltZQoJCQl9IHsKCQkJCW4uZmFjdG9ySW50ZWdlci5wcm9kdWN0IHsgOnggfAoJCQkJCW9laXNBMDAzOTYxKHhbMUxdKSBeIHhbMkxdCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_n) {
    return _if_3(_equalsSign_2(_n, 1n), function () {
      return 1n;
    }, function () {
      return _if_3(_isPrime_1(_n), function () {
        return _prime_1(_plusSign_2(_primePi_1(_n), 1n));
      }, function () {
        return _product_2(_factorInteger_1(_n), function (_x) {
          return _circumflexAccent_2(
            _oeisA003961_1(_at_2(_x, 1n)),
            _at_2(_x, 2n),
          );
        });
      });
    });
  },
], [
  ["oeisA004718"],
  ["n"],
  "eyA6biB8CgkJbGV0IGIgPSBuLmJpbmFyeUV4cGFuc2lvbi5yZXZlcnNlOwoJCWxldCB6ID0gMEw7CgkJbGV0IFtwLCBxXSA9IFswTCwgMExdOwoJCWIuZG8geyA6aSB8CgkJCShpID0gMEwpLmlmIHsKCQkJCXogOj0geiArIDFMCgkJCX0gewoJCQkJei5pc0V2ZW4uaWYgewoJCQkJCXAgOj0gcCArIDFMCgkJCQl9IHsKCQkJCQlxIDo9IHEgKyAxTAoJCQkJfQoJCQl9CgkJfTsKCQlwIC0gcQoJfQ==",
  function (_n) {
    let _b = _reverse_1(_binaryExpansion_1(_n));
    let _z = 0n;
    let __SplVar1 = _assertIsOfSize_2([0n, 0n], 2n);
    let _p = _at_2(__SplVar1, 1n);
    let _q = _at_2(__SplVar1, 2n);
    _do_2(_b, function (_i) {
      return _if_3(_equalsSign_2(_i, 0n), function () {
        return _z = _plusSign_2(_z, 1n);
      }, function () {
        return _if_3(_isEven_1(_z), function () {
          return _p = _plusSign_2(_p, 1n);
        }, function () {
          return _q = _plusSign_2(_q, 1n);
        });
      });
    });
    return _hyphenMinus_2(_p, _q);
  },
], [
  ["oeisA005940"],
  ["n"],
  "eyA6biB8CgkJKG4gLSAxTCkuZG91ZG5hU2VxdWVuY2VGdW5jdGlvbgoJfQ==",
  function (_n) {
    return _doudnaSequenceFunction_1(_hyphenMinus_2(_n, 1n));
  },
], [
  ["oeisA007814"],
  ["n"],
  "eyA6biB8CgkJbi5pbnRlZ2VyRXhwb25lbnQoMkwpCgl9",
  function (_n) {
    return _integerExponent_2(_n, 2n);
  },
], [
  ["oeisA007949"],
  ["n"],
  "eyA6biB8CgkJbi5pbnRlZ2VyRXhwb25lbnQoM0wpCgl9",
  function (_n) {
    return _integerExponent_2(_n, 3n);
  },
], [
  ["oeisA014486"],
  ["n"],
  "eyA6biB8CgkJbi5jYXRhbGFuVW5yYW5rCgl9",
  function (_n) {
    return _catalanUnrank_1(_n);
  },
], [
  ["oeisA020652"],
  ["n"],
  "eyA6biB8CgkJbGV0IGMgPSAxTDsKCQlsZXQgaiA9IDFMOwoJCWxldCBrID0gMkw7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJayA6PSBrICsgMUw7CgkJCWMgOj0gYyArIGsuZXVsZXJQaGkKCQl9OwoJCWMgOj0gYyAtIGsuZXVsZXJQaGk7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJKGouZ2NkKGspID0gMUwpLmlmVHJ1ZSB7CgkJCQljIDo9IGMgKyAxTAoJCQl9OwoJCQlqIDo9IGogKyAxTAoJCX07CgkJaiAtIDFMCgl9",
  function (_n) {
    let _c = 1n;
    let _j = 1n;
    let _k = 2n;
    _whileTrue_2(function () {
      return _lessThanSign_2(_c, _n);
    }, function () {
      _k = _plusSign_2(_k, 1n);
      return _c = _plusSign_2(_c, _eulerPhi_1(_k));
    });
    _c = _hyphenMinus_2(_c, _eulerPhi_1(_k));
    _whileTrue_2(function () {
      return _lessThanSign_2(_c, _n);
    }, function () {
      _ifTrue_2(_equalsSign_2(_gcd_2(_j, _k), 1n), function () {
        return _c = _plusSign_2(_c, 1n);
      });
      return _j = _plusSign_2(_j, 1n);
    });
    return _hyphenMinus_2(_j, 1n);
  },
], [
  ["oeisA020653"],
  ["n"],
  "eyA6biB8CgkJbGV0IGMgPSAwTDsKCQlsZXQgayA9IDJMOwoJCWxldCBqID0gMUw7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJYyA6PSBjICsgay5ldWxlclBoaTsKCQkJayA6PSBrICsgMUwKCQl9OwoJCWMgOj0gYyAtIChrIC0gMUwpLmV1bGVyUGhpOwoJCXsKCQkJYyA8IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCShqLmdjZChrIC0gMUwpID0gMUwpLmlmVHJ1ZSB7CgkJCQljIDo9IGMgKyAxTAoJCQl9OwoJCQlqIDo9IGogKyAxTAoJCX07CgkJayAtIGoKCX0=",
  function (_n) {
    let _c = 0n;
    let _k = 2n;
    let _j = 1n;
    _whileTrue_2(function () {
      return _lessThanSign_2(_c, _n);
    }, function () {
      _c = _plusSign_2(_c, _eulerPhi_1(_k));
      return _k = _plusSign_2(_k, 1n);
    });
    _c = _hyphenMinus_2(_c, _eulerPhi_1(_hyphenMinus_2(_k, 1n)));
    _whileTrue_2(function () {
      return _lessThanSign_2(_c, _n);
    }, function () {
      _ifTrue_2(
        _equalsSign_2(_gcd_2(_j, _hyphenMinus_2(_k, 1n)), 1n),
        function () {
          return _c = _plusSign_2(_c, 1n);
        },
      );
      return _j = _plusSign_2(_j, 1n);
    });
    return _hyphenMinus_2(_k, _j);
  },
], [
  ["oeisA036044"],
  ["n"],
  "eyA6biB8CgkJKDFMIC0gbi5iaW5hcnlFeHBhbnNpb24pCgkJLnJldmVyc2UKCQkuZnJvbURpZ2l0cygyTCkKCX0=",
  function (_n) {
    return _fromDigits_2(
      _reverse_1(_hyphenMinus_2(1n, _binaryExpansion_1(_n))),
      2n,
    );
  },
], [
  ["oeisA038567"],
  ["n"],
  "eyA6biB8CgkJbGV0IGsgPSAwTDsKCQl7CgkJCTFMLnRvKGspLmV1bGVyUGhpLnN1bSA8PSBuCgkJfS53aGlsZVRydWUgewoJCQlrIDo9IGsgKyAxTAoJCX07CgkJawoJfQ==",
  function (_n) {
    let _k = 0n;
    _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_sum_1(_eulerPhi_1(_to_2(1n, _k))), _n);
    }, function () {
      return _k = _plusSign_2(_k, 1n);
    });
    return _k;
  },
], [
  ["oeisA038568"],
  ["n"],
  "eyA6biB8CgkJbGV0IGMgPSAxTDsKCQlsZXQgayA9IDJMOwoJCWxldCBqID0gMUw7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJYyA6PSBjICsgKDJMICogay5ldWxlclBoaSk7CgkJCWsgOj0gayArIDFMCgkJfTsKCQljIDo9IGMgLSAoMkwgKiAoayAtIDFMKS5ldWxlclBoaSk7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJKGouZ2NkKGsgLSAxTCkgPSAxTCkuaWZUcnVlIHsKCQkJCWMgOj0gYyArIDJMCgkJCX07CgkJCWogOj0gaiArIDFMCgkJfTsKCQkoYyA+IG4pLmlmIHsKCQkJaiAtIDFMCgkJfSB7CgkJCWsgLSAxTAoJCX0KCX0=",
  function (_n) {
    let _c = 1n;
    let _k = 2n;
    let _j = 1n;
    _whileTrue_2(function () {
      return _lessThanSign_2(_c, _n);
    }, function () {
      _c = _plusSign_2(_c, _asterisk_2(2n, _eulerPhi_1(_k)));
      return _k = _plusSign_2(_k, 1n);
    });
    _c = _hyphenMinus_2(
      _c,
      _asterisk_2(2n, _eulerPhi_1(_hyphenMinus_2(_k, 1n))),
    );
    _whileTrue_2(function () {
      return _lessThanSign_2(_c, _n);
    }, function () {
      _ifTrue_2(
        _equalsSign_2(_gcd_2(_j, _hyphenMinus_2(_k, 1n)), 1n),
        function () {
          return _c = _plusSign_2(_c, 2n);
        },
      );
      return _j = _plusSign_2(_j, 1n);
    });
    return _if_3(_greaterThanSign_2(_c, _n), function () {
      return _hyphenMinus_2(_j, 1n);
    }, function () {
      return _hyphenMinus_2(_k, 1n);
    });
  },
], [
  ["oeisA038569"],
  ["n"],
  "eyA6biB8CgkJbGV0IGMgPSAxTDsKCQlsZXQgayA9IDJMOwoJCWxldCBqID0gMUw7CgkJewoJCQljIDw9IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCWMgOj0gYyArICgyTCAqIGsuZXVsZXJQaGkpOwoJCQlrIDo9IGsgKyAxTAoJCX07CgkJYyA6PSBjIC0gKDJMICogKGsgLSAxTCkuZXVsZXJQaGkpOwoJCXsKCQkJYyA8PSBuCgkJfS53aGlsZVRydWUgewoJCQkoai5nY2QoayAtIDFMKSA9IDFMKS5pZlRydWUgewoJCQkJYyA6PSBjICsgMkwKCQkJfTsKCQkJaiA6PSBqICsgMUwKCQl9OwoJCShjID4gKG4gKyAxTCkpLmlmIHsKCQkJayAtIDFMCgkJfSB7CgkJCWogLSAxTAoJCX0KCX0=",
  function (_n) {
    let _c = 1n;
    let _k = 2n;
    let _j = 1n;
    _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_c, _n);
    }, function () {
      _c = _plusSign_2(_c, _asterisk_2(2n, _eulerPhi_1(_k)));
      return _k = _plusSign_2(_k, 1n);
    });
    _c = _hyphenMinus_2(
      _c,
      _asterisk_2(2n, _eulerPhi_1(_hyphenMinus_2(_k, 1n))),
    );
    _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_c, _n);
    }, function () {
      _ifTrue_2(
        _equalsSign_2(_gcd_2(_j, _hyphenMinus_2(_k, 1n)), 1n),
        function () {
          return _c = _plusSign_2(_c, 2n);
        },
      );
      return _j = _plusSign_2(_j, 1n);
    });
    return _if_3(_greaterThanSign_2(_c, _plusSign_2(_n, 1n)), function () {
      return _hyphenMinus_2(_k, 1n);
    }, function () {
      return _hyphenMinus_2(_j, 1n);
    });
  },
], [
  ["oeisA071156"],
  ["n"],
  "eyA6biB8CgkJbi5vZWlzQTAxNDQ4Ni5vZWlzQTA4NTE5OAoJfQ==",
  function (_n) {
    return _oeisA085198_1(_oeisA014486_1(_n));
  },
], [
  ["oeisA080300"],
  ["n"],
  "eyA6biB8CgkJbi5pc0R5Y2tXb3JkLmlmIHsKCQkJbi5jYXRhbGFuUmFuawoJCX0gewoJCQkwTAoJCX0KCX0=",
  function (_n) {
    return _if_3(_isDyckWord_1(_n), function () {
      return _catalanRank_1(_n);
    }, function () {
      return 0n;
    });
  },
], [
  ["oeisA085198"],
  ["n"],
  "eyA6biB8CgkJbGV0IHMgPSAwTDsKCQlsZXQgaCA9IDFMOwoJCWxldCBpID0gMkw7CgkJbGV0IGZpID0gMUw7CgkJewoJCQluICE9IDBMCgkJfS53aGlsZVRydWUgewoJCQluLmlzT2RkLmlmIHsKCQkJCW4gOj0gKG4gLSAxTCkgLy8gMkw7CgkJCQloIDo9IGggLSAxTAoJCQl9IHsKCQkJCW4gOj0gbiAvLyAyTDsKCQkJCXMgOj0gcyArIChoICogZmkpOwoJCQkJaCA6PSBoICsgMUw7CgkJCQlmaSA6PSBmaSAqIGk7CgkJCQlpIDo9IGkgKyAxTAoJCQl9CgkJfTsKCQlzCgl9",
  function (_n) {
    let _s = 0n;
    let _h = 1n;
    let _i = 2n;
    let _fi = 1n;
    _whileTrue_2(function () {
      return _exclamationMarkEqualsSign_2(_n, 0n);
    }, function () {
      return _if_3(_isOdd_1(_n), function () {
        _n = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
        return _h = _hyphenMinus_2(_h, 1n);
      }, function () {
        _n = _solidusSolidus_2(_n, 2n);
        _s = _plusSign_2(_s, _asterisk_2(_h, _fi));
        _h = _plusSign_2(_h, 1n);
        _fi = _asterisk_2(_fi, _i);
        return _i = _plusSign_2(_i, 1n);
      });
    });
    return _s;
  },
], [
  ["oeisA101369"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSAyLjAuc3FydDsKCQluLmlzRXZlbi5pZiB7CgkJCW4gKyAobiAvIG0gLSAoMS4wIC8gbSkpLmZsb29yCgkJfSB7CgkJCTFMICsgKG4gLyBtKS5mbG9vcgoJCX0KCX0=",
  function (_n) {
    let _m = _sqrt_1(2.0);
    return _if_3(_isEven_1(_n), function () {
      return _plusSign_2(
        _n,
        _floor_1(_hyphenMinus_2(_solidus_2(_n, _m), _solidus_2(1.0, _m))),
      );
    }, function () {
      return _plusSign_2(1n, _floor_1(_solidus_2(_n, _m)));
    });
  },
], [
  ["oeisA122111"],
  ["n"],
  "eyA6biB8CgkJbGV0IHAgPSBuLmZhY3RvckludGVnZXIuY29sbGVjdCB7IDpmIHwKCQkJTGlzdChmWzJdLCBmWzFdLnByaW1lUGkpCgkJfS5jYXRlbmF0ZTsKCQlsZXQgbSA9IHAubWF4OwoJCTFMLnRvKG0pLnByb2R1Y3QgeyA6aSB8CgkJCXAuc3VtIHsgOmogfAoJCQkJKGogPj0gaSkuYm9vbGUKCQkJfS5wcmltZQoJCX0KCX0=",
  function (_n) {
    let _p = _catenate_1(_collect_2(_factorInteger_1(_n), function (_f) {
      return _List_2(_at_2(_f, 2n), _primePi_1(_at_2(_f, 1n)));
    }));
    let _m = _max_1(_p);
    return _product_2(_to_2(1n, _m), function (_i) {
      return _prime_1(_sum_2(_p, function (_j) {
        return _boole_1(_greaterThanSignEqualsSign_2(_j, _i));
      }));
    });
  },
], [
  ["oeisA343029"],
  ["n"],
  "eyA6biB8CgkJbGV0IGIgPSBuLmJpbmFyeUV4cGFuc2lvbi5yZXZlcnNlOwoJCWxldCB6ID0gMEw7CgkJbGV0IHAgPSAwTDsKCQliLmRvIHsgOmkgfAoJCQkoaUwgPSAwKS5pZiB7CgkJCQl6IDo9IHogKyAxTAoJCQl9IHsKCQkJCXouaXNFdmVuLmlmVHJ1ZSB7CgkJCQkJcCA6PSBwICsgMUwKCQkJCX0KCQkJfQoJCX07CgkJcAoJfQ==",
  function (_n) {
    let _b = _reverse_1(_binaryExpansion_1(_n));
    let _z = 0n;
    let _p = 0n;
    _do_2(_b, function (_i) {
      return _if_3(_equalsSign_2(_iL, 0n), function () {
        return _z = _plusSign_2(_z, 1n);
      }, function () {
        return _ifTrue_2(_isEven_1(_z), function () {
          return _p = _plusSign_2(_p, 1n);
        });
      });
    });
    return _p;
  },
], [
  ["oeisA343030"],
  ["n"],
  "eyA6biB8CgkJbGV0IGIgPSBuLmJpbmFyeUV4cGFuc2lvbi5yZXZlcnNlOwoJCWxldCB6ID0gMEw7CgkJbGV0IHEgPSAwTDsKCQliLmRvIHsgOmkgfAoJCQkoaSA9IDBMKS5pZiB7CgkJCQl6IDo9IHogKyAxTAoJCQl9IHsKCQkJCXouaXNPZGQuaWZUcnVlIHsKCQkJCQlxIDo9IHEgKyAxTAoJCQkJfQoJCQl9CgkJfTsKCQlxCgl9",
  function (_n) {
    let _b = _reverse_1(_binaryExpansion_1(_n));
    let _z = 0n;
    let _q = 0n;
    _do_2(_b, function (_i) {
      return _if_3(_equalsSign_2(_i, 0n), function () {
        return _z = _plusSign_2(_z, 1n);
      }, function () {
        return _ifTrue_2(_isOdd_1(_z), function () {
          return _q = _plusSign_2(_q, 1n);
        });
      });
    });
    return _q;
  },
]]);
_declareMethodList_3(["System"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisFunctionDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ29laXNGdW5jdGlvbkRpY3Rpb25hcnknKSB7CgkJCSgKCQkJCSdBMDAxMzE3JzogeyA6biB8IG4ub2Vpc0EwMDEzMTcgfSwKCQkJCSdBMDAzOTYxJzogeyA6biB8IG4ub2Vpc0EwMDM5NjEgfSwKCQkJCSdBMDA1OTQwJzogeyA6biB8IG4ub2Vpc0EwMDU5NDAgfSwKCQkJCSdBMDA3ODE0JzogeyA6biB8IG4ub2Vpc0EwMDc4MTQgfSwKCQkJCSdBMDA3OTQ5JzogeyA6biB8IG4ub2Vpc0EwMDc5NDkgfSwKCQkJCSdBMDE0NDg2JzogeyA6biB8IG4ub2Vpc0EwMTQ0ODYgfSwKCQkJCSdBMDIwNjUyJzogeyA6biB8IG4ub2Vpc0EwMjA2NTIgfSwKCQkJCSdBMDIwNjUzJzogeyA6biB8IG4ub2Vpc0EwMjA2NTMgfSwKCQkJCSdBMDM2MDQ0JzogeyA6biB8IG4ub2Vpc0EwMzYwNDQgfSwKCQkJCSdBMDM4NTY3JzogeyA6biB8IG4ub2Vpc0EwMzg1NjcgfSwKCQkJCSdBMDM4NTY4JzogeyA6biB8IG4ub2Vpc0EwMzg1NjggfSwKCQkJCSdBMDM4NTY5JzogeyA6biB8IG4ub2Vpc0EwMzg1NjkgfSwKCQkJCSdBMDcxMTU2JzogeyA6biB8IG4ub2Vpc0EwNzExNTYgfSwKCQkJCSdBMDgwMzAwJzogeyA6biB8IG4ub2Vpc0EwODAzMDAgfSwKCQkJCSdBMDg1MTk4JzogeyA6biB8IG4ub2Vpc0EwODUxOTggfSwKCQkJCSdBMTAxMzY5JzogeyA6biB8IG4ub2Vpc0ExMDEzNjkgfSwKCQkJCSdBMTIyMTExJzogeyA6biB8IG4ub2Vpc0ExMjIxMTEgfSwKCQkJCSdBMzQzMDI5JzogeyA6biB8IG4ub2Vpc0EzNDMwMjkgfSwKCQkJCSdBMzQzMDMwJzogeyA6biB8IG4ub2Vpc0EzNDMwMzAgfQoJCQkpCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "oeisFunctionDictionary", function () {
      return _Record_1([["A001317", function (_n) {
        return _oeisA001317_1(_n);
      }], ["A003961", function (_n) {
        return _oeisA003961_1(_n);
      }], ["A005940", function (_n) {
        return _oeisA005940_1(_n);
      }], ["A007814", function (_n) {
        return _oeisA007814_1(_n);
      }], ["A007949", function (_n) {
        return _oeisA007949_1(_n);
      }], ["A014486", function (_n) {
        return _oeisA014486_1(_n);
      }], ["A020652", function (_n) {
        return _oeisA020652_1(_n);
      }], ["A020653", function (_n) {
        return _oeisA020653_1(_n);
      }], ["A036044", function (_n) {
        return _oeisA036044_1(_n);
      }], ["A038567", function (_n) {
        return _oeisA038567_1(_n);
      }], ["A038568", function (_n) {
        return _oeisA038568_1(_n);
      }], ["A038569", function (_n) {
        return _oeisA038569_1(_n);
      }], ["A071156", function (_n) {
        return _oeisA071156_1(_n);
      }], ["A080300", function (_n) {
        return _oeisA080300_1(_n);
      }], ["A085198", function (_n) {
        return _oeisA085198_1(_n);
      }], ["A101369", function (_n) {
        return _oeisA101369_1(_n);
      }], ["A122111", function (_n) {
        return _oeisA122111_1(_n);
      }], ["A343029", function (_n) {
        return _oeisA343029_1(_n);
      }], ["A343030", function (_n) {
        return _oeisA343030_1(_n);
      }]]);
    });
  },
]]);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm9laXNGdW5jdGlvbkRpY3Rpb25hcnkuYXQoc2VsZikKCX0=",
  function (_self) {
    return _at_2(_oeisFunctionDictionary_1(_system), _self);
  },
]]);
_declareMethodList_3(["Integer"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisA004001Terms"],
  ["k"],
  "eyA6ayB8CgkJbGV0IGEgPSBNYXAgeyA6biB8CgkJCShuIDw9IDJMKS5pZiB7CgkJCQkxTAoJCQl9IHsKCQkJCWFbYVtuIC0gMUxdXSArIGFbbiAtIGFbbiAtIDFMXV0KCQkJfQoJCX07CgkJYVsxTCAuLiBrXQoJfQ==",
  function (_k) {
    let _a = _Map_1(function (_n) {
      return _if_3(_lessThanSignEqualsSign_2(_n, 2n), function () {
        return 1n;
      }, function () {
        return _plusSign_2(
          _at_2(_a, _at_2(_a, _hyphenMinus_2(_n, 1n))),
          _at_2(_a, _hyphenMinus_2(_n, _at_2(_a, _hyphenMinus_2(_n, 1n)))),
        );
      });
    });
    return _atAll_2(_a, _listRange_2(1n, _k));
  },
], [
  ["oeisA051135Terms"],
  ["k"],
  "eyA6ayB8CgkJbGV0IG0gPSAoayArIDJMKSAqIDJMOwoJCWxldCBhID0gbS5vZWlzQTAwNDAwMVRlcm1zOwoJCShrICsgMUwgPiBhLm1heCkuaWYgewoJCQlrLmVycm9yKCdvZWlzQTA1MTEzNVRlcm1zJykKCQl9IHsKCQkJbGV0IGIgPSBMaXN0KGEubWF4LCAwTCk7CgkJCWEuZG8geyA6aSB8CgkJCQliW2ldIDo9IGJbaV0gKyAxTAoJCQl9OwoJCQliLmZpcnN0KGspCgkJfQoJfQ==",
  function (_k) {
    let _m = _asterisk_2(_plusSign_2(_k, 2n), 2n);
    let _a = _oeisA004001Terms_1(_m);
    return _if_3(
      _greaterThanSign_2(_plusSign_2(_k, 1n), _max_1(_a)),
      function () {
        return _error_2(_k, "oeisA051135Terms");
      },
      function () {
        let _b = _List_2(_max_1(_a), 0n);
        _do_2(_a, function (_i) {
          return _putInPlace_3(_b, _i, _plusSign_2(_at_2(_b, _i), 1n));
        });
        return _first_2(_b, _k);
      },
    );
  },
], [
  ["oeisA306246Terms"],
  ["m"],
  "eyA6bSB8CgkJbGV0IG8gPSBMaXN0KG0sIDBMKTsKCQlsZXQgcCA9IG5pbDsKCQlsZXQgcSA9IG5pbDsKCQkxTC50b0NvbGxlY3QobSkgeyA6biB8CgkJCWxldCB2ID0gKG4gPD0gMkwpLmlmIHsKCQkJCW4KCQkJfSB7CgkJCQlxICsgcAoJCQl9OwoJCQlxIDo9IHA7CgkJCXAgOj0gb1sxTCArIHZdIDo9IG9bMUwgKyB2XSArIDFMOwoJCQl2CgkJfQoJfQ==",
  function (_m) {
    let _o = _List_2(_m, 0n);
    let _p = null;
    let _q = null;
    return _toCollect_3(1n, _m, function (_n) {
      let _v = _if_3(_lessThanSignEqualsSign_2(_n, 2n), function () {
        return _n;
      }, function () {
        return _plusSign_2(_q, _p);
      });
      _q = _p;
      _p = _putInPlace_3(
        _o,
        _plusSign_2(1n, _v),
        _plusSign_2(_at_2(_o, _plusSign_2(1n, _v)), 1n),
      );
      return _v;
    });
  },
]]);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisTerms"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdBMDA0MDAxJyAtPiB7IGsub2Vpc0EwMDQwMDFUZXJtcyB9LAoJCQkJJ0EzMDYyNDYnIC0+IHsgay5vZWlzQTMwNjI0NlRlcm1zIH0sCgkJCQknQTA1MTEzNScgLT4geyBrLm9laXNBMDUxMTM1VGVybXMgfQoJCQldCgkJKQoJfQ==",
  function (_self, _k) {
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2("A004001", function () {
        return _oeisA004001Terms_1(_k);
      }),
      _hyphenMinusGreaterThanSign_2("A306246", function () {
        return _oeisA306246Terms_1(_k);
      }),
      _hyphenMinusGreaterThanSign_2("A051135", function () {
        return _oeisA051135Terms_1(_k);
      }),
    ]);
  },
]]);
_declareTrait_2("@OeisSequence", "OnlineEncyclopediaOfIntegerSequences");
_declareMethodList_3(
  ["@OeisSequence"],
  "OnlineEncyclopediaOfIntegerSequences",
  [[
    ["bFileUrl"],
    ["self"],
    "eyA6c2VsZiB8CgkJVXJsKAoJCQknaHR0cHM6Ly9vZWlzLm9yZy8lL2IlLnR4dCcuZm9ybWF0KAoJCQkJWwoJCQkJCXNlbGYuaWRlbnRpZmllciwKCQkJCQlzZWxmLmlkZW50aWZpZXIuYWxsQnV0Rmlyc3QKCQkJCV0KCQkJKQoJCSkKCX0=",
    function (_self) {
      return _Url_1(
        _format_2("https://oeis.org/%/b%.txt", [
          _identifier_1(_self),
          _allButFirst_1(_identifier_1(_self)),
        ]),
      );
    },
  ], [
    ["data"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5kYXRhVGV4dAoJCS5zcGxpdE9uKCcsJykKCQkuY29sbGVjdCB7IDp4IHwKCQkJeC5wYXJzZURlY2ltYWxJbnRlZ2VyCgkJfQoJfQ==",
    function (_self) {
      return _collect_2(_splitOn_2(_dataText_1(_self), ","), function (_x) {
        return _parseDecimalInteger_1(_x);
      });
    },
  ], [
    ["isChanged"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnY2hhbmdlZCcpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "changed");
    },
  ], [
    ["isComplete"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnZnVsbCcpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "full");
    },
  ], [
    ["isConstant"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnY29ucycpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "cons");
    },
  ], [
    ["isCore"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnY29yZScpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "core");
    },
  ], [
    ["isEasy"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnZWFzeScpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "easy");
    },
  ], [
    ["isEigensequence"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnZWlnZW4nKQoJfQ==",
    function (_self) {
      return _includes_2(_keywords_1(_self), "eigen");
    },
  ], [
    ["isFinite"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnZmluaScpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "fini");
    },
  ], [
    ["isHard"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnaGFyZCcpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "hard");
    },
  ], [
    ["isIrregularTable"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygndGFiZicpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "tabf");
    },
  ], [
    ["isMultiplicative"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnbXVsdCcpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "mult");
    },
  ], [
    ["isNice"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnbmljZScpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "nice");
    },
  ], [
    ["isNonNegative"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnbm9ubicpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "nonn");
    },
  ], [
    ["isTable"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygndGFibCcpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "tabl");
    },
  ], [
    ["isValid"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5pZGVudGlmaWVyLmlzT2Vpc0lkZW50aWZpZXIKCX0=",
    function (_self) {
      return _isOeisIdentifier_1(_identifier_1(_self));
    },
  ], [
    ["isWalk"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnd2FsaycpCgl9",
    function (_self) {
      return _includes_2(_keywords_1(_self), "walk");
    },
  ], [
    ["jsonUrl"],
    ["self"],
    "eyA6c2VsZiB8CgkJVXJsKAoJCQknaHR0cHM6Ly9vZWlzLm9yZy9zZWFyY2g/cT1pZDolJmZtdD1qc29uJy5mb3JtYXQoCgkJCQlbCgkJCQkJc2VsZi5pZGVudGlmaWVyCgkJCQldCgkJCSkKCQkpCgl9",
    function (_self) {
      return _Url_1(
        _format_2("https://oeis.org/search?q=id:%&fmt=json", [
          _identifier_1(_self),
        ]),
      );
    },
  ], [
    ["offset"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5vZmZzZXRUZXh0CgkJLnNwbGl0T24oJywnKQoJCS5jb2xsZWN0KHBhcnNlRGVjaW1hbEludGVnZXIvMSkKCX0=",
    function (_self) {
      return _collect_2(
        _splitOn_2(_offsetText_1(_self), ","),
        _parseDecimalInteger_1,
      );
    },
  ], [
    ["readSequenceFile"],
    ["self", "directoryName"],
    "eyA6c2VsZiA6ZGlyZWN0b3J5TmFtZSB8CgkJc3lzdGVtLnJlYWRUZXh0RmlsZSgKCQkJc2VsZi5zZXF1ZW5jZUZpbGVOYW1lKGRpcmVjdG9yeU5hbWUpCgkJKQoJfQ==",
    function (_self, _directoryName) {
      return _readTextFile_2(
        _system,
        _sequenceFileName_2(_self, _directoryName),
      );
    },
  ], [
    ["sequenceFileName"],
    ["self", "directoryName"],
    "eyA6c2VsZiA6ZGlyZWN0b3J5TmFtZSB8CgkJbGV0IGsgPSBzZWxmLmlkZW50aWZpZXI7CgkJbGV0IGogPSBrLmZpcnN0KDQpOwoJCSclL3NlcS8lLyUuc2VxJy5mb3JtYXQoW2RpcmVjdG9yeU5hbWUsIGosIGtdKQoJfQ==",
    function (_self, _directoryName) {
      let _k = _identifier_1(_self);
      let _j = _first_2(_k, 4n);
      return _format_2("%/seq/%/%.seq", [_directoryName, _j, _k]);
    },
  ], [
    ["stableKeywords"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy53aXRob3V0VW5zdGFibGVPZWlzS2V5d29yZHMKCX0=",
    function (_self) {
      return _withoutUnstableOeisKeywords_1(_keywords_1(_self));
    },
  ], [
    ["subscriptOfFirstTerm"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5vZmZzZXQuYXQoMSkKCX0=",
    function (_self) {
      return _at_2(_offset_1(_self), 1n);
    },
  ]],
);
_declareType_6(
  "OeisEntry",
  false,
  "OnlineEncyclopediaOfIntegerSequences",
  ["@Object", "@Store", "@Equal", "@OeisSequence"],
  ["identifier", "entryRecord", "bFileCache"],
  "String",
);
_declareMethodList_3(["OeisEntry"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["bFileData"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGJGaWxlRGF0YSA9IHNlbGYuYkZpbGVDYWNoZTsKCQliRmlsZURhdGEuaWZOaWwgewoJCQlzZWxmLmVycm9yKCdiRmlsZURhdGE6IG5vdCBmZXRjaGVkJykKCQl9Cgl9",
  function (_self) {
    let _bFileData = _bFileCache_1(_self);
    return _ifNil_2(_bFileData, function () {
      return _error_2(_self, "bFileData: not fetched");
    });
  },
], [
  ["bFileIsValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGRhdGEgPSBzZWxmLmJGaWxlRGF0YTsKCQlsZXQgayA9IGRhdGEuc2l6ZTsKCQlsZXQgaW5kaWNlcyA9IGRhdGEuY29sdW1uKDFMKTsKCQlsZXQgaSA9IHNlbGYuc3Vic2NyaXB0T2ZGaXJzdFRlcm07CgkJaW5kaWNlcyA9IFtpIC4uIGkgKyBrIC0gMUxdCgl9",
  function (_self) {
    let _data = _bFileData_1(_self);
    let _k = _size_1(_data);
    let _indices = _column_2(_data, 1n);
    let _i = _subscriptOfFirstTerm_1(_self);
    return _equalsSign_2(
      _indices,
      _listRange_2(_i, _hyphenMinus_2(_plusSign_2(_i, _k), 1n)),
    );
  },
], [
  ["bFileSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iRmlsZURhdGEuY29sdW1uKDJMKQoJfQ==",
  function (_self) {
    return _column_2(_bFileData_1(_self), 2n);
  },
], [
  ["dataText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgnZGF0YScpCgl9",
  function (_self) {
    return _lookupField_2(_self, "data");
  },
], [
  ["fetch"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmZldGNoRW50cnlSZWNvcmQsCgkJCXNlbGYuZmV0Y2hCRmlsZQoJCV0uYWxsRnVsZmlsbGVkLnRoZW4geyA6dW51c2VkIHwKCQkJc2VsZgoJCX0KCX0=",
  function (_self) {
    return _then_2(
      _allFulfilled_1([_fetchEntryRecord_1(_self), _fetchBFile_1(_self)]),
      function (_unused) {
        return _self;
      },
    );
  },
], [
  ["fetchBFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iRmlsZVVybC5jYWNoZWRGZXRjaE1pbWVUeXBlKAoJCQknT25saW5lRW5jeWNsb3BlZGlhT2ZJbnRlZ2VyU2VxdWVuY2VzJywKCQkJJ3RleHQvcGxhaW4nCgkJKS50aGVuIHsgOmRhdGEgfAoJCQlzZWxmLmJGaWxlQ2FjaGUgOj0gZGF0YS5vZWlzUGFyc2VCRmlsZTsKCQkJc2VsZgoJCX0KCX0=",
  function (_self) {
    return _then_2(
      _cachedFetchMimeType_3(
        _bFileUrl_1(_self),
        "OnlineEncyclopediaOfIntegerSequences",
        "text/plain",
      ),
      function (_data) {
        _bFileCacheMutateInPlace_2(_self, _oeisParseBFile_1(_data));
        return _self;
      },
    );
  },
], [
  ["fetchEntryRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLmVudHJ5UmVjb3JkOwoJCXIuaWZOaWwgewoJCQlzZWxmLmpzb25VcmwuZmV0Y2hNaW1lVHlwZSgKCQkJCSdhcHBsaWNhdGlvbi9qc29uJwoJCQkpLnRoZW4geyA6ZGF0YSB8CgkJCQlsZXQgW2VudHJ5UmVjb3JkXSA9IGRhdGE7CgkJCQlzZWxmLmVudHJ5UmVjb3JkIDo9IGVudHJ5UmVjb3JkOwoJCQkJc2VsZgoJCQl9CgkJfSB7CgkJCXIucmVzb2x2ZWRQcm9taXNlCgkJfQoJfQ==",
  function (_self) {
    let _r = _entryRecord_1(_self);
    return _ifNil_3(_r, function () {
      return _then_2(
        _fetchMimeType_2(_jsonUrl_1(_self), "application/json"),
        function (_data) {
          let __SplVar2 = _assertIsOfSize_2(_data, 1n);
          let _entryRecord = _at_2(__SplVar2, 1n);
          _entryRecordMutateInPlace_2(_self, _entryRecord);
          return _self;
        },
      );
    }, function () {
      return _resolvedPromise_1(_r);
    });
  },
], [
  ["isEqualBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihzZWxmLmlkZW50aWZpZXIsIG9wZXJhbmQuaWRlbnRpZmllcikKCX0=",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _aFunction_2(_identifier_1(_self), _identifier_1(_operand));
  },
], [
  ["keywords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgna2V5d29yZCcpLnNwbGl0T24oJywnKQoJfQ==",
  function (_self) {
    return _splitOn_2(_lookupField_2(_self, "keyword"), ",");
  },
], [
  ["lookupField"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlsZXQgciA9IHNlbGYuZW50cnlSZWNvcmQ7CgkJci5pZk5pbCB7CgkJCXNlbGYuZmV0Y2hFbnRyeVJlY29yZDsKCQkJc2VsZi5lcnJvcignbG9va3VwRmllbGQ6IGVudHJ5IHJlY29yZCBub3QgZmV0Y2hlZCcpCgkJfSB7CgkJCXIuYXQoa2V5KQoJCX0KCX0=",
  function (_self, _key) {
    let _r = _entryRecord_1(_self);
    return _ifNil_3(_r, function () {
      _fetchEntryRecord_1(_self);
      return _error_2(_self, "lookupField: entry record not fetched");
    }, function () {
      return _at_2(_r, _key);
    });
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgnbmFtZScpCgl9",
  function (_self) {
    return _lookupField_2(_self, "name");
  },
], [
  ["number"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgnbnVtYmVyJykKCX0=",
  function (_self) {
    return _lookupField_2(_self, "number");
  },
], [
  ["offsetText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgnb2Zmc2V0JykKCX0=",
  function (_self) {
    return _lookupField_2(_self, "offset");
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ09laXNFbnRyeSglKScuZm9ybWF0KFtzZWxmLmlkZW50aWZpZXIuc3RvcmVTdHJpbmddKQoJfQ==",
  function (_self) {
    return _format_2("OeisEntry(%)", [_storeString_1(_identifier_1(_self))]);
  },
], [
  ["withData"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZmV0Y2hFbnRyeVJlY29yZC50aGVuIHsgOmUgfAoJCQlhRnVuY3Rpb24oZS5kYXRhKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _then_2(_fetchEntryRecord_1(_self), function (_e) {
      return _aFunction_1(_data_1(_e));
    });
  },
]]);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["OeisEntry"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm9laXNFbnRyaWVzLmF0SWZBYnNlbnRQdXQhKHNlbGYpIHsKCQkJdW5jaGVja2VkT2Vpc0VudHJ5KHNlbGYsIG5pbCwgbmlsKQoJCX0KCX0=",
  function (_self) {
    return _atIfAbsentPutInPlace_3(_oeisEntries_1(_system), _self, function () {
      return _uncheckedOeisEntry_3(_self, null, null);
    });
  },
]]);
_declareType_6(
  "OeisSequenceFile",
  false,
  "OnlineEncyclopediaOfIntegerSequences",
  ["@Object", "@Equal", "@OeisSequence"],
  ["identifier", "sequenceFileLines"],
  "String",
);
_declareMethodList_3(
  ["OeisSequenceFile"],
  "OnlineEncyclopediaOfIntegerSequences",
  [[
    ["author"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi51bmlxdWVGaWVsZCgnJUEnKQoJfQ==",
    function (_self) {
      return _uniqueField_2(_self, "%A");
    },
  ], [
    ["dataText"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IHMgPSBzZWxmLnVuaXF1ZUZpZWxkKCclUycpOwoJCWxldCB0ID0gc2VsZi51bmlxdWVGaWVsZE9yTmlsKCclVCcpOwoJCWxldCB1ID0gc2VsZi51bmlxdWVGaWVsZE9yTmlsKCclVScpOwoJCVtzLCB0LCB1XS5kZWxldGVNaXNzaW5nLnN0cmluZ0NhdGVuYXRlCgl9",
    function (_self) {
      let _s = _uniqueField_2(_self, "%S");
      let _t = _uniqueFieldOrNil_2(_self, "%T");
      let _u = _uniqueFieldOrNil_2(_self, "%U");
      return _stringCatenate_1(_deleteMissing_1([_s, _t, _u]));
    },
  ], [
    ["field"],
    ["self", "code"],
    "eyA6c2VsZiA6Y29kZSB8CgkJbGV0IHByZWZpeCA9ICclICUgJy5mb3JtYXQoW2NvZGUsIHNlbGYuaWRlbnRpZmllcl0pOwoJCXNlbGYuc2VxdWVuY2VGaWxlTGluZXMuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmJlZ2luc1dpdGgocHJlZml4KQoJCX0uY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5kcm9wKDExTCkKCQl9Cgl9",
    function (_self, _code) {
      let _prefix = _format_2("% % ", [_code, _identifier_1(_self)]);
      return _collect_2(
        _select_2(_sequenceFileLines_1(_self), function (_each) {
          return _beginsWith_2(_each, _prefix);
        }),
        function (_each) {
          return _drop_2(_each, 11n);
        },
      );
    },
  ], [
    ["keywords"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi51bmlxdWVGaWVsZCgnJUsnKS5zcGxpdE9uKCcsJykKCX0=",
    function (_self) {
      return _splitOn_2(_uniqueField_2(_self, "%K"), ",");
    },
  ], [
    ["name"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi51bmlxdWVGaWVsZCgnJU4nKQoJfQ==",
    function (_self) {
      return _uniqueField_2(_self, "%N");
    },
  ], [
    ["number"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5pZGVudGlmaWVyLmFsbEJ1dEZpcnN0LnBhcnNlRGVjaW1hbEludGVnZXIKCX0=",
    function (_self) {
      return _parseDecimalInteger_1(_allButFirst_1(_identifier_1(_self)));
    },
  ], [
    ["offsetText"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi51bmlxdWVGaWVsZCgnJU8nKQoJfQ==",
    function (_self) {
      return _uniqueField_2(_self, "%O");
    },
  ], [
    ["uniqueField"],
    ["self", "code"],
    "eyA6c2VsZiA6Y29kZSB8CgkJbGV0IFtlXSA9IHNlbGYuZmllbGQoY29kZSk7CgkJZQoJfQ==",
    function (_self, _code) {
      let __SplVar3 = _assertIsOfSize_2(_field_2(_self, _code), 1n);
      let _e = _at_2(__SplVar3, 1n);
      return _e;
    },
  ], [
    ["uniqueFieldOrNil"],
    ["self", "code"],
    "eyA6c2VsZiA6Y29kZSB8CgkJbGV0IGUgPSBzZWxmLmZpZWxkKGNvZGUpOwoJCWUuc2l6ZS5jYXNlT2YoCgkJCVsKCQkJCTBMIC0+IHsgbmlsIH0sCgkJCQkxTCAtPiB7IGVbMUxdIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCd1bmlxdWVGaWVsZE9yTmlsJykKCQl9Cgl9",
    function (_self, _code) {
      let _e = _field_2(_self, _code);
      return _caseOf_3(_size_1(_e), [
        _hyphenMinusGreaterThanSign_2(0n, function () {
          return null;
        }),
        _hyphenMinusGreaterThanSign_2(1n, function () {
          return _at_2(_e, 1n);
        }),
      ], function () {
        return _error_2(_self, "uniqueFieldOrNil");
      });
    },
  ]],
);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["OeisSequenceFile"],
  ["self", "directoryName"],
  "eyA6c2VsZiA6ZGlyZWN0b3J5TmFtZSB8CgkJdW5jaGVja2VkT2Vpc1NlcXVlbmNlRmlsZSgKCQkJc2VsZiwKCQkJT2Vpc0VudHJ5KHNlbGYpLnJlYWRTZXF1ZW5jZUZpbGUoZGlyZWN0b3J5TmFtZSkubGluZXMKCQkpCgl9",
  function (_self, _directoryName) {
    return _uncheckedOeisSequenceFile_2(
      _self,
      _lines_1(_readSequenceFile_2(_OeisEntry_1(_self), _directoryName)),
    );
  },
], [
  ["OeisSequenceFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJT2Vpc1NlcXVlbmNlRmlsZSgKCQkJc2VsZiwKCQkJc3lzdGVtLmVudmlyb25tZW50VmFyaWFibGUoJ09FSVNfREFUQScpCgkJKQoJfQ==",
  function (_self) {
    return _OeisSequenceFile_2(
      _self,
      _environmentVariable_2(_system, "OEIS_DATA"),
    );
  },
]]);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["isOeisIdentifier"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNoYXJhY3RlcnM7CgkJYy5zaXplID0gN0wgJiB7CgkJCWNbMUxdID0gJ0EnICYgewoJCQkJMkwudG8oN0wpLmFsbFNhdGlzZnkgeyA6aSB8CgkJCQkJY1tpXS5pc0RpZ2l0CgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self) {
    let _c = _characters_1(_self);
    return _ampersand_2(_equalsSign_2(_size_1(_c), 7n), function () {
      return _ampersand_2(_equalsSign_2(_at_2(_c, 1n), "A"), function () {
        return _allSatisfy_2(_to_2(2n, 7n), function (_i) {
          return _isDigit_1(_at_2(_c, _i));
        });
      });
    });
  },
], [
  ["oeisNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxCdXRGaXJzdC5wYXJzZURlY2ltYWxJbnRlZ2VyCgl9",
  function (_self) {
    return _parseDecimalInteger_1(_allButFirst_1(_self));
  },
], [
  ["oeisParseBFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lcy5yZWplY3QgeyA6cyB8CgkJCXMuaXNFbXB0eSB8IHsKCQkJCXMuYmVnaW5zV2l0aCgnIycpCgkJCX0KCQl9LmNvbGxlY3QgeyA6cyB8CgkJCXMuc3BsaXRPbignICcpLmNvbGxlY3QgeyA6biB8CgkJCQluLnBhcnNlRGVjaW1hbEludGVnZXIKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _collect_2(
      _reject_2(_lines_1(_self), function (_s) {
        return _verticalLine_2(_isEmpty_1(_s), function () {
          return _beginsWith_2(_s, "#");
        });
      }),
      function (_s) {
        return _collect_2(_splitOn_2(_s, " "), function (_n) {
          return _parseDecimalInteger_1(_n);
        });
      },
    );
  },
]]);
_declareMethodList_3(["Integer"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["OeisEntry"],
  ["self"],
  "eyA6c2VsZiB8CgkJT2Vpc0VudHJ5KHNlbGYub2Vpc0lkZW50aWZpZXIpCgl9",
  function (_self) {
    return _OeisEntry_1(_oeisIdentifier_1(_self));
  },
], [
  ["oeisIdentifier"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0EnICsrIHNlbGYuaW50ZWdlclN0cmluZy5wYWRMZWZ0KFs2TF0sICcwJykKCX0=",
  function (_self) {
    return _plusSignPlusSign_2(
      "A",
      _padLeft_3(_integerString_1(_self), [6n], "0"),
    );
  },
]]);
_declareMethodList_3(["System"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["splOeisEntryListing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnNwbE9laXNSZWZlcmVuY2VzOwoJCWxldCBlID0gci52YWx1ZXMuY2F0ZW5hdGUubnViLnNvcnQ7CgkJZS5kbyB7IDprIHwKCQkJbGV0IHYgPSByLnNlbGVjdCB7IDp4IHwKCQkJCXguaW5jbHVkZXMoaykKCQkJfS5rZXlzOwoJCQknLSAlOiAlJy5mb3JtYXQoCgkJCQlbCgkJCQkJaywKCQkJCQl2LmNvbGxlY3QgeyA6eCB8CgkJCQkJCSdgJWAnLmZvcm1hdChbeF0pCgkJCQkJfS5zdHJpbmdJbnRlcmNhbGF0ZSgnLCAnKQoJCQkJXQoJCQkpLnByaW50TGluZQoJCX07CgkJbmlsCgl9",
  function (_self) {
    let _r = _splOeisReferences_1(_self);
    let _e = _sort_1(_nub_1(_catenate_1(_values_1(_r))));
    _do_2(_e, function (_k) {
      let _v = _keys_1(_select_2(_r, function (_x) {
        return _includes_2(_x, _k);
      }));
      return _printLine_1(
        _format_2("- %: %", [
          _k,
          _stringIntercalate_2(
            _collect_2(_v, function (_x) {
              return _format_2("`%`", [_x]);
            }),
            ", ",
          ),
        ]),
      );
    });
    return null;
  },
], [
  ["splOeisMethodListing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcGxPZWlzUmVmZXJlbmNlcy5rZXlzQW5kVmFsdWVzRG8geyA6ayA6diB8CgkJCSctIGAlYDogJScuZm9ybWF0KAoJCQkJWwoJCQkJCWssCgkJCQkJdi5pc0VtcHR5LmlmIHsKCQkJCQkJJy4uLicKCQkJCQl9IHsKCQkJCQkJdi51bndvcmRzCgkJCQkJfQoJCQkJXQoJCQkpLnByaW50TGluZQoJCX0KCX0=",
  function (_self) {
    return _keysAndValuesDo_2(_splOeisReferences_1(_self), function (_k, _v) {
      return _printLine_1(
        _format_2("- `%`: %", [
          _k,
          _if_3(_isEmpty_1(_v), function () {
            return "...";
          }, function () {
            return _unwords_1(_v);
          }),
        ]),
      );
    });
  },
], [
  ["splOeisReferences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NwbE9laXNSZWZlcmVuY2VzJykgewoJCQlzZWxmLmhlbHBJbmRleC5uYW1lcygnUmVmZXJlbmNlJykuY29sbGVjdCB7IDpuIHwKCQkJCWxldCByID0gc2VsZi5yZWFkSGVscEZpbGUobikub2Vpc1JlZmVyZW5jZXM7CgkJCQlyLmlmRW1wdHkgewoJCQkJCW5pbAoJCQkJfSB7CgkJCQkJbiAtPiByCgkJCQl9CgkJCX0uZGVsZXRlTWlzc2luZy5SZWNvcmQKCQl9Cgl9",
  function (_self) {
    return _cached_3(_self, "splOeisReferences", function () {
      return _Record_1(
        _deleteMissing_1(
          _collect_2(_names_2(_helpIndex_1(_self), "Reference"), function (_n) {
            let _r = _oeisReferences_1(_readHelpFile_2(_self, _n));
            return _ifEmpty_3(_r, function () {
              return null;
            }, function () {
              return _hyphenMinusGreaterThanSign_2(_n, _r);
            });
          }),
        ),
      );
    });
  },
]]);
_declareMethodList_3(["System"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisBFileData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ09laXNCRmlsZURhdGEnKQoJfQ==",
  function (_self) {
    return _requireLibraryItem_2(_self, "OeisBFileData");
  },
], [
  ["oeisEntries"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ29laXNFbnRyaWVzJykgewoJCQlNYXAoKQoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "oeisEntries", function () {
      return _Map_0();
    });
  },
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "OeisBFileData"],
      ["category", "Math/IntegerSequences"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/oeis/OeisBFileData.json",
      ],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
_declareMethodList_3(["List"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG9laXNGdW5jdGlvbi8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _oeisFunction_1);
  },
], [
  ["withoutUnstableOeisKeywords"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHVuc3RhYmxlID0gWydjaGFuZ2VkJywgJ25ldyddOwoJCXNlbGYucmVqZWN0IHsgOmVhY2ggfAoJCQl1bnN0YWJsZS5pbmNsdWRlcyhlYWNoKQoJCX0KCX0=",
  function (_self) {
    let _unstable = ["changed", "new"];
    return _reject_2(_self, function (_each) {
      return _includes_2(_unstable, _each);
    });
  },
]]);
