/*  Requires: LibraryItem  */

_declareMethodList_3(
  ["Integer", "@SmallInteger"],
  "OnlineEncyclopediaOfIntegerSequences",
  [[
    ["oeisA001317"],
    ["n"],
    "eyA6biB8CgkJeyA6eCB8CgkJCXguYml0WG9yKHguYml0U2hpZnRMZWZ0KDFMKSkKCQl9Lml0ZXJhdGUoMUwsIG4pCgl9",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _iterate_3(
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _bitXor_2(_x, _bitShiftLeft_2(_x, 1n));
        }, ["x"]),
        1n,
        _n,
      );
    }, ["n"]),
  ], [
    ["oeisA003961"],
    ["n"],
    "eyA6biB8CgkJKG4gPSAxTCkuaWYgewoJCQkxTAoJCX0gewoJCQluLmlzUHJpbWUuaWYgewoJCQkJKG4ucHJpbWVQaSArIDFMKS5wcmltZQoJCQl9IHsKCQkJCW4uZmFjdG9ySW50ZWdlci5wcm9kdWN0IHsgOnggfAoJCQkJCW9laXNBMDAzOTYxKHhbMUxdKSBeIHhbMkxdCgkJCQl9CgkJCX0KCQl9Cgl9",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _isPrime_1(_n),
            sl.annotateFunction(function () {
              /* Statements */
              return _prime_1(_plusSign_2(_primePi_1(_n), 1n));
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _product_2(
                _factorInteger_1(_n),
                sl.annotateFunction(function (_x) {
                  /* Statements */
                  return _circumflexAccent_2(
                    _oeisA003961_1(_at_2(_x, 1n)),
                    _at_2(_x, 2n),
                  );
                }, ["x"]),
              );
            }, []),
          );
        }, []),
      );
    }, ["n"]),
  ], [
    ["oeisA004718"],
    ["n"],
    "eyA6biB8CgkJbGV0IGIgPSBuLmJpbmFyeUV4cGFuc2lvbi5yZXZlcnNlOwoJCWxldCB6ID0gMEw7CgkJbGV0IFtwLCBxXSA9IFswTCwgMExdOwoJCWIuZG8geyA6aSB8CgkJCShpID0gMEwpLmlmIHsKCQkJCXogOj0geiArIDFMCgkJCX0gewoJCQkJei5pc0V2ZW4uaWYgewoJCQkJCXAgOj0gcCArIDFMCgkJCQl9IHsKCQkJCQlxIDo9IHEgKyAxTAoJCQkJfQoJCQl9CgkJfTsKCQlwIC0gcQoJfQ==",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _b = _reverse_1(_binaryExpansion_1(_n));
      let _z = 0n;
      let __SplVar1 = _assertIsOfSize_2([0n, 0n], 2n);
      let _p = _at_2(__SplVar1, 1n);
      let _q = _at_2(__SplVar1, 2n);
      _do_2(
        _b,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _if_3(
            _equalsSign_2(_i, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _z = _plusSign_2(_z, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _isEven_1(_z),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _p = _plusSign_2(_p, 1n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _q = _plusSign_2(_q, 1n);
                }, []),
              );
            }, []),
          );
        }, ["i"]),
      );
      return _hyphenMinus_2(_p, _q);
    }, ["n"]),
  ], [
    ["oeisA005940"],
    ["n"],
    "eyA6biB8CgkJKG4gLSAxTCkuZG91ZG5hU2VxdWVuY2VGdW5jdGlvbgoJfQ==",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _doudnaSequenceFunction_1(_hyphenMinus_2(_n, 1n));
    }, ["n"]),
  ], [
    ["oeisA007814"],
    ["n"],
    "eyA6biB8CgkJbi5pbnRlZ2VyRXhwb25lbnQoMkwpCgl9",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _integerExponent_2(_n, 2n);
    }, ["n"]),
  ], [
    ["oeisA007949"],
    ["n"],
    "eyA6biB8CgkJbi5pbnRlZ2VyRXhwb25lbnQoM0wpCgl9",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _integerExponent_2(_n, 3n);
    }, ["n"]),
  ], [
    ["oeisA014486"],
    ["n"],
    "eyA6biB8CgkJbi5jYXRhbGFuVW5yYW5rCgl9",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _catalanUnrank_1(_n);
    }, ["n"]),
  ], [
    ["oeisA020652"],
    ["n"],
    "eyA6biB8CgkJbGV0IGMgPSAxTDsKCQlsZXQgaiA9IDFMOwoJCWxldCBrID0gMkw7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJayA6PSBrICsgMUw7CgkJCWMgOj0gYyArIGsuZXVsZXJQaGkKCQl9OwoJCWMgOj0gYyAtIGsuZXVsZXJQaGk7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJKGouZ2NkKGspID0gMUwpLmlmVHJ1ZSB7CgkJCQljIDo9IGMgKyAxTAoJCQl9OwoJCQlqIDo9IGogKyAxTAoJCX07CgkJaiAtIDFMCgl9",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _c = 1n;
      let _j = 1n;
      let _k = 2n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_c, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _k = _plusSign_2(_k, 1n);
          return _c = _plusSign_2(_c, _eulerPhi_1(_k));
        }, []),
      );
      _c = _hyphenMinus_2(_c, _eulerPhi_1(_k));
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_c, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _ifTrue_2(
            _equalsSign_2(_gcd_2(_j, _k), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _c = _plusSign_2(_c, 1n);
            }, []),
          );
          return _j = _plusSign_2(_j, 1n);
        }, []),
      );
      return _hyphenMinus_2(_j, 1n);
    }, ["n"]),
  ], [
    ["oeisA020653"],
    ["n"],
    "eyA6biB8CgkJbGV0IGMgPSAwTDsKCQlsZXQgayA9IDJMOwoJCWxldCBqID0gMUw7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJYyA6PSBjICsgay5ldWxlclBoaTsKCQkJayA6PSBrICsgMUwKCQl9OwoJCWMgOj0gYyAtIChrIC0gMUwpLmV1bGVyUGhpOwoJCXsKCQkJYyA8IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCShqLmdjZChrIC0gMUwpID0gMUwpLmlmVHJ1ZSB7CgkJCQljIDo9IGMgKyAxTAoJCQl9OwoJCQlqIDo9IGogKyAxTAoJCX07CgkJayAtIGoKCX0=",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _c = 0n;
      let _k = 2n;
      let _j = 1n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_c, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _c = _plusSign_2(_c, _eulerPhi_1(_k));
          return _k = _plusSign_2(_k, 1n);
        }, []),
      );
      _c = _hyphenMinus_2(_c, _eulerPhi_1(_hyphenMinus_2(_k, 1n)));
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_c, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _ifTrue_2(
            _equalsSign_2(_gcd_2(_j, _hyphenMinus_2(_k, 1n)), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _c = _plusSign_2(_c, 1n);
            }, []),
          );
          return _j = _plusSign_2(_j, 1n);
        }, []),
      );
      return _hyphenMinus_2(_k, _j);
    }, ["n"]),
  ], [
    ["oeisA036044"],
    ["n"],
    "eyA6biB8CgkJKDFMIC0gbi5iaW5hcnlFeHBhbnNpb24pCgkJLnJldmVyc2UKCQkuZnJvbURpZ2l0cygyTCkKCX0=",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _fromDigits_2(
        _reverse_1(_hyphenMinus_2(1n, _binaryExpansion_1(_n))),
        2n,
      );
    }, ["n"]),
  ], [
    ["oeisA038567"],
    ["n"],
    "eyA6biB8CgkJbGV0IGsgPSAwTDsKCQl7CgkJCTFMLnRvKGspLmV1bGVyUGhpLnN1bSA8PSBuCgkJfS53aGlsZVRydWUgewoJCQlrIDo9IGsgKyAxTAoJCX07CgkJawoJfQ==",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _k = 0n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(
            _sum_1(_eulerPhi_1(_to_2(1n, _k))),
            _n,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _k = _plusSign_2(_k, 1n);
        }, []),
      );
      return _k;
    }, ["n"]),
  ], [
    ["oeisA038568"],
    ["n"],
    "eyA6biB8CgkJbGV0IGMgPSAxTDsKCQlsZXQgayA9IDJMOwoJCWxldCBqID0gMUw7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJYyA6PSBjICsgKDJMICogay5ldWxlclBoaSk7CgkJCWsgOj0gayArIDFMCgkJfTsKCQljIDo9IGMgLSAoMkwgKiAoayAtIDFMKS5ldWxlclBoaSk7CgkJewoJCQljIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJKGouZ2NkKGsgLSAxTCkgPSAxTCkuaWZUcnVlIHsKCQkJCWMgOj0gYyArIDJMCgkJCX07CgkJCWogOj0gaiArIDFMCgkJfTsKCQkoYyA+IG4pLmlmIHsKCQkJaiAtIDFMCgkJfSB7CgkJCWsgLSAxTAoJCX0KCX0=",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _c = 1n;
      let _k = 2n;
      let _j = 1n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_c, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _c = _plusSign_2(_c, _asterisk_2(2n, _eulerPhi_1(_k)));
          return _k = _plusSign_2(_k, 1n);
        }, []),
      );
      _c = _hyphenMinus_2(
        _c,
        _asterisk_2(2n, _eulerPhi_1(_hyphenMinus_2(_k, 1n))),
      );
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_c, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _ifTrue_2(
            _equalsSign_2(_gcd_2(_j, _hyphenMinus_2(_k, 1n)), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _c = _plusSign_2(_c, 2n);
            }, []),
          );
          return _j = _plusSign_2(_j, 1n);
        }, []),
      );
      return _if_3(
        _greaterThanSign_2(_c, _n),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_j, 1n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_k, 1n);
        }, []),
      );
    }, ["n"]),
  ], [
    ["oeisA038569"],
    ["n"],
    "eyA6biB8CgkJbGV0IGMgPSAxTDsKCQlsZXQgayA9IDJMOwoJCWxldCBqID0gMUw7CgkJewoJCQljIDw9IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCWMgOj0gYyArICgyTCAqIGsuZXVsZXJQaGkpOwoJCQlrIDo9IGsgKyAxTAoJCX07CgkJYyA6PSBjIC0gKDJMICogKGsgLSAxTCkuZXVsZXJQaGkpOwoJCXsKCQkJYyA8PSBuCgkJfS53aGlsZVRydWUgewoJCQkoai5nY2QoayAtIDFMKSA9IDFMKS5pZlRydWUgewoJCQkJYyA6PSBjICsgMkwKCQkJfTsKCQkJaiA6PSBqICsgMUwKCQl9OwoJCShjID4gKG4gKyAxTCkpLmlmIHsKCQkJayAtIDFMCgkJfSB7CgkJCWogLSAxTAoJCX0KCX0=",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _c = 1n;
      let _k = 2n;
      let _j = 1n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_c, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _c = _plusSign_2(_c, _asterisk_2(2n, _eulerPhi_1(_k)));
          return _k = _plusSign_2(_k, 1n);
        }, []),
      );
      _c = _hyphenMinus_2(
        _c,
        _asterisk_2(2n, _eulerPhi_1(_hyphenMinus_2(_k, 1n))),
      );
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_c, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _ifTrue_2(
            _equalsSign_2(_gcd_2(_j, _hyphenMinus_2(_k, 1n)), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _c = _plusSign_2(_c, 2n);
            }, []),
          );
          return _j = _plusSign_2(_j, 1n);
        }, []),
      );
      return _if_3(
        _greaterThanSign_2(_c, _plusSign_2(_n, 1n)),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_k, 1n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_j, 1n);
        }, []),
      );
    }, ["n"]),
  ], [
    ["oeisA071156"],
    ["n"],
    "eyA6biB8CgkJbi5vZWlzQTAxNDQ4Ni5vZWlzQTA4NTE5OAoJfQ==",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _oeisA085198_1(_oeisA014486_1(_n));
    }, ["n"]),
  ], [
    ["oeisA080300"],
    ["n"],
    "eyA6biB8CgkJbi5pc0R5Y2tXb3JkLmlmIHsKCQkJbi5jYXRhbGFuUmFuawoJCX0gewoJCQkwTAoJCX0KCX0=",
    sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _isDyckWord_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _catalanRank_1(_n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["n"]),
  ], [
    ["oeisA085198"],
    ["n"],
    "eyA6biB8CgkJbGV0IHMgPSAwTDsKCQlsZXQgaCA9IDFMOwoJCWxldCBpID0gMkw7CgkJbGV0IGZpID0gMUw7CgkJewoJCQluICE9IDBMCgkJfS53aGlsZVRydWUgewoJCQluLmlzT2RkLmlmIHsKCQkJCW4gOj0gKG4gLSAxTCkgLy8gMkw7CgkJCQloIDo9IGggLSAxTAoJCQl9IHsKCQkJCW4gOj0gbiAvLyAyTDsKCQkJCXMgOj0gcyArIChoICogZmkpOwoJCQkJaCA6PSBoICsgMUw7CgkJCQlmaSA6PSBmaSAqIGk7CgkJCQlpIDo9IGkgKyAxTAoJCQl9CgkJfTsKCQlzCgl9",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _s = 0n;
      let _h = 1n;
      let _i = 2n;
      let _fi = 1n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _exclamationMarkEqualsSign_2(_n, 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _isOdd_1(_n),
            sl.annotateFunction(function () {
              /* Statements */
              _n = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
              return _h = _hyphenMinus_2(_h, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _n = _solidusSolidus_2(_n, 2n);
              _s = _plusSign_2(_s, _asterisk_2(_h, _fi));
              _h = _plusSign_2(_h, 1n);
              _fi = _asterisk_2(_fi, _i);
              return _i = _plusSign_2(_i, 1n);
            }, []),
          );
        }, []),
      );
      return _s;
    }, ["n"]),
  ], [
    ["oeisA101369"],
    ["n"],
    "eyA6biB8CgkJbGV0IG0gPSAyLjAuc3FydDsKCQluLmlzRXZlbi5pZiB7CgkJCW4gKyAobiAvIG0gLSAoMS4wIC8gbSkpLmZsb29yCgkJfSB7CgkJCTFMICsgKG4gLyBtKS5mbG9vcgoJCX0KCX0=",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _m = _sqrt_1(2.0);
      return _if_3(
        _isEven_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _n,
            _floor_1(_hyphenMinus_2(_solidus_2(_n, _m), _solidus_2(1.0, _m))),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(1n, _floor_1(_solidus_2(_n, _m)));
        }, []),
      );
    }, ["n"]),
  ], [
    ["oeisA122111"],
    ["n"],
    "eyA6biB8CgkJbGV0IHAgPSBuLmZhY3RvckludGVnZXIuY29sbGVjdCB7IDpmIHwKCQkJTGlzdChmWzJdLCBmWzFdLnByaW1lUGkpCgkJfS5jYXRlbmF0ZTsKCQlsZXQgbSA9IHAubWF4OwoJCTFMLnRvKG0pLnByb2R1Y3QgeyA6aSB8CgkJCXAuc3VtIHsgOmogfAoJCQkJKGogPj0gaSkuYm9vbGUKCQkJfS5wcmltZQoJCX0KCX0=",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _p = _catenate_1(
        _collect_2(
          _factorInteger_1(_n),
          sl.annotateFunction(function (_f) {
            /* Statements */
            return _List_2(_at_2(_f, 2n), _primePi_1(_at_2(_f, 1n)));
          }, ["f"]),
        ),
      );
      let _m = _max_1(_p);
      return _product_2(
        _to_2(1n, _m),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _prime_1(_sum_2(
            _p,
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _boole_1(_greaterThanSignEqualsSign_2(_j, _i));
            }, ["j"]),
          ));
        }, ["i"]),
      );
    }, ["n"]),
  ], [
    ["oeisA343029"],
    ["n"],
    "eyA6biB8CgkJbGV0IGIgPSBuLmJpbmFyeUV4cGFuc2lvbi5yZXZlcnNlOwoJCWxldCB6ID0gMEw7CgkJbGV0IHAgPSAwTDsKCQliLmRvIHsgOmkgfAoJCQkoaUwgPSAwKS5pZiB7CgkJCQl6IDo9IHogKyAxTAoJCQl9IHsKCQkJCXouaXNFdmVuLmlmVHJ1ZSB7CgkJCQkJcCA6PSBwICsgMUwKCQkJCX0KCQkJfQoJCX07CgkJcAoJfQ==",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _b = _reverse_1(_binaryExpansion_1(_n));
      let _z = 0n;
      let _p = 0n;
      _do_2(
        _b,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _if_3(
            _equalsSign_2(_iL, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _z = _plusSign_2(_z, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _ifTrue_2(
                _isEven_1(_z),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _p = _plusSign_2(_p, 1n);
                }, []),
              );
            }, []),
          );
        }, ["i"]),
      );
      return _p;
    }, ["n"]),
  ], [
    ["oeisA343030"],
    ["n"],
    "eyA6biB8CgkJbGV0IGIgPSBuLmJpbmFyeUV4cGFuc2lvbi5yZXZlcnNlOwoJCWxldCB6ID0gMEw7CgkJbGV0IHEgPSAwTDsKCQliLmRvIHsgOmkgfAoJCQkoaSA9IDBMKS5pZiB7CgkJCQl6IDo9IHogKyAxTAoJCQl9IHsKCQkJCXouaXNPZGQuaWZUcnVlIHsKCQkJCQlxIDo9IHEgKyAxTAoJCQkJfQoJCQl9CgkJfTsKCQlxCgl9",
    sl.annotateFunction(function (_n) {
      /* Statements */
      let _b = _reverse_1(_binaryExpansion_1(_n));
      let _z = 0n;
      let _q = 0n;
      _do_2(
        _b,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _if_3(
            _equalsSign_2(_i, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _z = _plusSign_2(_z, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _ifTrue_2(
                _isOdd_1(_z),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _q = _plusSign_2(_q, 1n);
                }, []),
              );
            }, []),
          );
        }, ["i"]),
      );
      return _q;
    }, ["n"]),
  ]],
);
_declareMethodList_3(["System"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisFunctionDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ29laXNGdW5jdGlvbkRpY3Rpb25hcnknKSB7CgkJCSgKCQkJCSdBMDAxMzE3JzogeyA6biB8IG4ub2Vpc0EwMDEzMTcgfSwKCQkJCSdBMDAzOTYxJzogeyA6biB8IG4ub2Vpc0EwMDM5NjEgfSwKCQkJCSdBMDA1OTQwJzogeyA6biB8IG4ub2Vpc0EwMDU5NDAgfSwKCQkJCSdBMDA3ODE0JzogeyA6biB8IG4ub2Vpc0EwMDc4MTQgfSwKCQkJCSdBMDA3OTQ5JzogeyA6biB8IG4ub2Vpc0EwMDc5NDkgfSwKCQkJCSdBMDE0NDg2JzogeyA6biB8IG4ub2Vpc0EwMTQ0ODYgfSwKCQkJCSdBMDIwNjUyJzogeyA6biB8IG4ub2Vpc0EwMjA2NTIgfSwKCQkJCSdBMDIwNjUzJzogeyA6biB8IG4ub2Vpc0EwMjA2NTMgfSwKCQkJCSdBMDM2MDQ0JzogeyA6biB8IG4ub2Vpc0EwMzYwNDQgfSwKCQkJCSdBMDM4NTY3JzogeyA6biB8IG4ub2Vpc0EwMzg1NjcgfSwKCQkJCSdBMDM4NTY4JzogeyA6biB8IG4ub2Vpc0EwMzg1NjggfSwKCQkJCSdBMDM4NTY5JzogeyA6biB8IG4ub2Vpc0EwMzg1NjkgfSwKCQkJCSdBMDcxMTU2JzogeyA6biB8IG4ub2Vpc0EwNzExNTYgfSwKCQkJCSdBMDgwMzAwJzogeyA6biB8IG4ub2Vpc0EwODAzMDAgfSwKCQkJCSdBMDg1MTk4JzogeyA6biB8IG4ub2Vpc0EwODUxOTggfSwKCQkJCSdBMTAxMzY5JzogeyA6biB8IG4ub2Vpc0ExMDEzNjkgfSwKCQkJCSdBMTIyMTExJzogeyA6biB8IG4ub2Vpc0ExMjIxMTEgfSwKCQkJCSdBMzQzMDI5JzogeyA6biB8IG4ub2Vpc0EzNDMwMjkgfSwKCQkJCSdBMzQzMDMwJzogeyA6biB8IG4ub2Vpc0EzNDMwMzAgfQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "oeisFunctionDictionary",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([[
          "A001317",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA001317_1(_n);
          }, ["n"]),
        ], [
          "A003961",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA003961_1(_n);
          }, ["n"]),
        ], [
          "A005940",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA005940_1(_n);
          }, ["n"]),
        ], [
          "A007814",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA007814_1(_n);
          }, ["n"]),
        ], [
          "A007949",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA007949_1(_n);
          }, ["n"]),
        ], [
          "A014486",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA014486_1(_n);
          }, ["n"]),
        ], [
          "A020652",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA020652_1(_n);
          }, ["n"]),
        ], [
          "A020653",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA020653_1(_n);
          }, ["n"]),
        ], [
          "A036044",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA036044_1(_n);
          }, ["n"]),
        ], [
          "A038567",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA038567_1(_n);
          }, ["n"]),
        ], [
          "A038568",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA038568_1(_n);
          }, ["n"]),
        ], [
          "A038569",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA038569_1(_n);
          }, ["n"]),
        ], [
          "A071156",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA071156_1(_n);
          }, ["n"]),
        ], [
          "A080300",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA080300_1(_n);
          }, ["n"]),
        ], [
          "A085198",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA085198_1(_n);
          }, ["n"]),
        ], [
          "A101369",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA101369_1(_n);
          }, ["n"]),
        ], [
          "A122111",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA122111_1(_n);
          }, ["n"]),
        ], [
          "A343029",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA343029_1(_n);
          }, ["n"]),
        ], [
          "A343030",
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _oeisA343030_1(_n);
          }, ["n"]),
        ]]);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm9laXNGdW5jdGlvbkRpY3Rpb25hcnkuYXQoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_oeisFunctionDictionary_1(_system), _self);
  }, ["self"]),
]]);
_declareMethodList_3(
  ["Integer", "@SmallInteger"],
  "OnlineEncyclopediaOfIntegerSequences",
  [[
    ["oeisA004001Terms"],
    ["k"],
    "eyA6ayB8CgkJbGV0IGEgPSBNYXAgeyA6biB8CgkJCShuIDw9IDJMKS5pZiB7CgkJCQkxTAoJCQl9IHsKCQkJCWFbYVtuIC0gMUxdXSArIGFbbiAtIGFbbiAtIDFMXV0KCQkJfQoJCX07CgkJYVsxTCAuLiBrXQoJfQ==",
    sl.annotateFunction(function (_k) {
      /* Statements */
      let _a = _Map_1(sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _at_2(_a, _at_2(_a, _hyphenMinus_2(_n, 1n))),
              _at_2(_a, _hyphenMinus_2(_n, _at_2(_a, _hyphenMinus_2(_n, 1n)))),
            );
          }, []),
        );
      }, ["n"]));
      return _atAll_2(_a, _listRange_2(1n, _k));
    }, ["k"]),
  ], [
    ["oeisA051135Terms"],
    ["k"],
    "eyA6ayB8CgkJbGV0IG0gPSAoayArIDJMKSAqIDJMOwoJCWxldCBhID0gbS5vZWlzQTAwNDAwMVRlcm1zOwoJCShrICsgMUwgPiBhLm1heCkuaWYgewoJCQlrLmVycm9yKCdvZWlzQTA1MTEzNVRlcm1zJykKCQl9IHsKCQkJbGV0IGIgPSBMaXN0KGEubWF4LCAwTCk7CgkJCWEuZG8geyA6aSB8CgkJCQliW2ldIDo9IGJbaV0gKyAxTAoJCQl9OwoJCQliLmZpcnN0KGspCgkJfQoJfQ==",
    sl.annotateFunction(function (_k) {
      /* Statements */
      let _m = _asterisk_2(_plusSign_2(_k, 2n), 2n);
      let _a = _oeisA004001Terms_1(_m);
      return _if_3(
        _greaterThanSign_2(_plusSign_2(_k, 1n), _max_1(_a)),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_k, "oeisA051135Terms");
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _b = _List_2(_max_1(_a), 0n);
          _do_2(
            _a,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _putInPlace_3(_b, _i, _plusSign_2(_at_2(_b, _i), 1n));
            }, ["i"]),
          );
          return _first_2(_b, _k);
        }, []),
      );
    }, ["k"]),
  ], [
    ["oeisA306246Terms"],
    ["m"],
    "eyA6bSB8CgkJbGV0IG8gPSBMaXN0KG0sIDBMKTsKCQlsZXQgcCA9IG5pbDsKCQlsZXQgcSA9IG5pbDsKCQkxTC50b0NvbGxlY3QobSkgeyA6biB8CgkJCWxldCB2ID0gKG4gPD0gMkwpLmlmIHsKCQkJCW4KCQkJfSB7CgkJCQlxICsgcAoJCQl9OwoJCQlxIDo9IHA7CgkJCXAgOj0gb1sxTCArIHZdIDo9IG9bMUwgKyB2XSArIDFMOwoJCQl2CgkJfQoJfQ==",
    sl.annotateFunction(function (_m) {
      /* Statements */
      let _o = _List_2(_m, 0n);
      let _p = null;
      let _q = null;
      return _toCollect_3(
        1n,
        _m,
        sl.annotateFunction(function (_n) {
          /* Statements */
          let _v = _if_3(
            _lessThanSignEqualsSign_2(_n, 2n),
            sl.annotateFunction(function () {
              /* Statements */
              return _n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(_q, _p);
            }, []),
          );
          _q = _p;
          _p = _putInPlace_3(
            _o,
            _plusSign_2(1n, _v),
            _plusSign_2(_at_2(_o, _plusSign_2(1n, _v)), 1n),
          );
          return _v;
        }, ["n"]),
      );
    }, ["m"]),
  ]],
);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisTerms"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdBMDA0MDAxJyAtPiB7IGsub2Vpc0EwMDQwMDFUZXJtcyB9LAoJCQkJJ0EzMDYyNDYnIC0+IHsgay5vZWlzQTMwNjI0NlRlcm1zIH0sCgkJCQknQTA1MTEzNScgLT4geyBrLm9laXNBMDUxMTM1VGVybXMgfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2(
        "A004001",
        sl.annotateFunction(function () {
          /* Statements */
          return _oeisA004001Terms_1(_k);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "A306246",
        sl.annotateFunction(function () {
          /* Statements */
          return _oeisA306246Terms_1(_k);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "A051135",
        sl.annotateFunction(function () {
          /* Statements */
          return _oeisA051135Terms_1(_k);
        }, []),
      ),
    ]);
  }, ["self", "k"]),
]]);
_declareTrait_2("@OeisSequence", "OnlineEncyclopediaOfIntegerSequences");
_declareMethodList_3(
  ["@OeisSequence"],
  "OnlineEncyclopediaOfIntegerSequences",
  [[
    ["bFileUrl"],
    ["self"],
    "eyA6c2VsZiB8CgkJVXJsKAoJCQknaHR0cHM6Ly9vZWlzLm9yZy8lL2IlLnR4dCcuZm9ybWF0KAoJCQkJWwoJCQkJCXNlbGYuaWRlbnRpZmllciwKCQkJCQlzZWxmLmlkZW50aWZpZXIuYWxsQnV0Rmlyc3QKCQkJCV0KCQkJKQoJCSkKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _Url_1(
        _format_2("https://oeis.org/%/b%.txt", [
          _identifier_1(_self),
          _allButFirst_1(_identifier_1(_self)),
        ]),
      );
    }, ["self"]),
  ], [
    ["data"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5kYXRhVGV4dAoJCS5zcGxpdE9uKCcsJykKCQkuY29sbGVjdCB7IDp4IHwKCQkJeC5wYXJzZURlY2ltYWxJbnRlZ2VyCgkJfQoJfQ==",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _collect_2(
        _splitOn_2(_dataText_1(_self), ","),
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _parseDecimalInteger_1(_x);
        }, ["x"]),
      );
    }, ["self"]),
  ], [
    ["isChanged"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnY2hhbmdlZCcpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "changed");
    }, ["self"]),
  ], [
    ["isComplete"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnZnVsbCcpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "full");
    }, ["self"]),
  ], [
    ["isConstant"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnY29ucycpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "cons");
    }, ["self"]),
  ], [
    ["isCore"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnY29yZScpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "core");
    }, ["self"]),
  ], [
    ["isEasy"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnZWFzeScpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "easy");
    }, ["self"]),
  ], [
    ["isEigensequence"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnZWlnZW4nKQoJfQ==",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "eigen");
    }, ["self"]),
  ], [
    ["isFinite"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnZmluaScpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "fini");
    }, ["self"]),
  ], [
    ["isHard"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnaGFyZCcpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "hard");
    }, ["self"]),
  ], [
    ["isIrregularTable"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygndGFiZicpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "tabf");
    }, ["self"]),
  ], [
    ["isMultiplicative"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnbXVsdCcpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "mult");
    }, ["self"]),
  ], [
    ["isNice"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnbmljZScpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "nice");
    }, ["self"]),
  ], [
    ["isNonNegative"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnbm9ubicpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "nonn");
    }, ["self"]),
  ], [
    ["isTable"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygndGFibCcpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "tabl");
    }, ["self"]),
  ], [
    ["isValid"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5pZGVudGlmaWVyLmlzT2Vpc0lkZW50aWZpZXIKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _isOeisIdentifier_1(_identifier_1(_self));
    }, ["self"]),
  ], [
    ["isWalk"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy5pbmNsdWRlcygnd2FsaycpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _includes_2(_keywords_1(_self), "walk");
    }, ["self"]),
  ], [
    ["jsonUrl"],
    ["self"],
    "eyA6c2VsZiB8CgkJVXJsKAoJCQknaHR0cHM6Ly9vZWlzLm9yZy9zZWFyY2g/cT1pZDolJmZtdD1qc29uJy5mb3JtYXQoCgkJCQlbCgkJCQkJc2VsZi5pZGVudGlmaWVyCgkJCQldCgkJCSkKCQkpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _Url_1(
        _format_2("https://oeis.org/search?q=id:%&fmt=json", [
          _identifier_1(_self),
        ]),
      );
    }, ["self"]),
  ], [
    ["offset"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5vZmZzZXRUZXh0CgkJLnNwbGl0T24oJywnKQoJCS5jb2xsZWN0KHBhcnNlRGVjaW1hbEludGVnZXIvMSkKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _collect_2(
        _splitOn_2(_offsetText_1(_self), ","),
        _parseDecimalInteger_1,
      );
    }, ["self"]),
  ], [
    ["readSequenceFile"],
    ["self", "directoryName"],
    "eyA6c2VsZiA6ZGlyZWN0b3J5TmFtZSB8CgkJc3lzdGVtLnJlYWRUZXh0RmlsZSgKCQkJc2VsZi5zZXF1ZW5jZUZpbGVOYW1lKGRpcmVjdG9yeU5hbWUpCgkJKQoJfQ==",
    sl.annotateFunction(function (_self, _directoryName) {
      /* Statements */
      return _readTextFile_2(
        _system,
        _sequenceFileName_2(_self, _directoryName),
      );
    }, ["self", "directoryName"]),
  ], [
    ["sequenceFileName"],
    ["self", "directoryName"],
    "eyA6c2VsZiA6ZGlyZWN0b3J5TmFtZSB8CgkJbGV0IGsgPSBzZWxmLmlkZW50aWZpZXI7CgkJbGV0IGogPSBrLmZpcnN0KDQpOwoJCSclL3NlcS8lLyUuc2VxJy5mb3JtYXQoW2RpcmVjdG9yeU5hbWUsIGosIGtdKQoJfQ==",
    sl.annotateFunction(function (_self, _directoryName) {
      /* Statements */
      let _k = _identifier_1(_self);
      let _j = _first_2(_k, 4n);
      return _format_2("%/seq/%/%.seq", [_directoryName, _j, _k]);
    }, ["self", "directoryName"]),
  ], [
    ["stableKeywords"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5rZXl3b3Jkcy53aXRob3V0VW5zdGFibGVPZWlzS2V5d29yZHMKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _withoutUnstableOeisKeywords_1(_keywords_1(_self));
    }, ["self"]),
  ], [
    ["subscriptOfFirstTerm"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5vZmZzZXQuYXQoMSkKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _at_2(_offset_1(_self), 1n);
    }, ["self"]),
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
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _bFileData = _bFileCache_1(_self);
    return _ifNil_2(
      _bFileData,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "bFileData: not fetched");
      }, []),
    );
  }, ["self"]),
], [
  ["bFileIsValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGRhdGEgPSBzZWxmLmJGaWxlRGF0YTsKCQlsZXQgayA9IGRhdGEuc2l6ZTsKCQlsZXQgaW5kaWNlcyA9IGRhdGEuY29sdW1uKDFMKTsKCQlsZXQgaSA9IHNlbGYuc3Vic2NyaXB0T2ZGaXJzdFRlcm07CgkJaW5kaWNlcyA9IFtpIC4uIGkgKyBrIC0gMUxdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _data = _bFileData_1(_self);
    let _k = _size_1(_data);
    let _indices = _column_2(_data, 1n);
    let _i = _subscriptOfFirstTerm_1(_self);
    return _equalsSign_2(
      _indices,
      _listRange_2(_i, _hyphenMinus_2(_plusSign_2(_i, _k), 1n)),
    );
  }, ["self"]),
], [
  ["bFileSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iRmlsZURhdGEuY29sdW1uKDJMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _column_2(_bFileData_1(_self), 2n);
  }, ["self"]),
], [
  ["dataText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgnZGF0YScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lookupField_2(_self, "data");
  }, ["self"]),
], [
  ["fetch"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmZldGNoRW50cnlSZWNvcmQsCgkJCXNlbGYuZmV0Y2hCRmlsZQoJCV0uYWxsRnVsZmlsbGVkLnRoZW4geyA6dW51c2VkIHwKCQkJc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _then_2(
      _allFulfilled_1([_fetchEntryRecord_1(_self), _fetchBFile_1(_self)]),
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _self;
      }, ["unused"]),
    );
  }, ["self"]),
], [
  ["fetchBFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iRmlsZVVybC5jYWNoZWRGZXRjaE1pbWVUeXBlKAoJCQknT25saW5lRW5jeWNsb3BlZGlhT2ZJbnRlZ2VyU2VxdWVuY2VzJywKCQkJJ3RleHQvcGxhaW4nCgkJKS50aGVuIHsgOmRhdGEgfAoJCQlzZWxmLmJGaWxlQ2FjaGUgOj0gZGF0YS5vZWlzUGFyc2VCRmlsZTsKCQkJc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _then_2(
      _cachedFetchMimeType_3(
        _bFileUrl_1(_self),
        "OnlineEncyclopediaOfIntegerSequences",
        "text/plain",
      ),
      sl.annotateFunction(function (_data) {
        /* Statements */
        _bFileCacheMutateInPlace_2(_self, _oeisParseBFile_1(_data));
        return _self;
      }, ["data"]),
    );
  }, ["self"]),
], [
  ["fetchEntryRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLmVudHJ5UmVjb3JkOwoJCXIuaWZOaWwgewoJCQlzZWxmLmpzb25VcmwuZmV0Y2hNaW1lVHlwZSgKCQkJCSdhcHBsaWNhdGlvbi9qc29uJwoJCQkpLnRoZW4geyA6ZGF0YSB8CgkJCQlsZXQgW2VudHJ5UmVjb3JkXSA9IGRhdGE7CgkJCQlzZWxmLmVudHJ5UmVjb3JkIDo9IGVudHJ5UmVjb3JkOwoJCQkJc2VsZgoJCQl9CgkJfSB7CgkJCXIucmVzb2x2ZWRQcm9taXNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _entryRecord_1(_self);
    return _ifNil_3(
      _r,
      sl.annotateFunction(function () {
        /* Statements */
        return _then_2(
          _fetchMimeType_2(_jsonUrl_1(_self), "application/json"),
          sl.annotateFunction(function (_data) {
            /* Statements */
            let __SplVar2 = _assertIsOfSize_2(_data, 1n);
            let _entryRecord = _at_2(__SplVar2, 1n);
            _entryRecordMutateInPlace_2(_self, _entryRecord);
            return _self;
          }, ["data"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _resolvedPromise_1(_r);
      }, []),
    );
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihzZWxmLmlkZW50aWZpZXIsIG9wZXJhbmQuaWRlbnRpZmllcikKCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_identifier_1(_self), _identifier_1(_operand));
  }, ["self", "operand", "aFunction/2"]),
], [
  ["keywords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgna2V5d29yZCcpLnNwbGl0T24oJywnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splitOn_2(_lookupField_2(_self, "keyword"), ",");
  }, ["self"]),
], [
  ["lookupField"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlsZXQgciA9IHNlbGYuZW50cnlSZWNvcmQ7CgkJci5pZk5pbCB7CgkJCXNlbGYuZmV0Y2hFbnRyeVJlY29yZDsKCQkJc2VsZi5lcnJvcignbG9va3VwRmllbGQ6IGVudHJ5IHJlY29yZCBub3QgZmV0Y2hlZCcpCgkJfSB7CgkJCXIuYXQoa2V5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    let _r = _entryRecord_1(_self);
    return _ifNil_3(
      _r,
      sl.annotateFunction(function () {
        /* Statements */
        _fetchEntryRecord_1(_self);
        return _error_2(_self, "lookupField: entry record not fetched");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_r, _key);
      }, []),
    );
  }, ["self", "key"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgnbmFtZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lookupField_2(_self, "name");
  }, ["self"]),
], [
  ["number"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgnbnVtYmVyJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lookupField_2(_self, "number");
  }, ["self"]),
], [
  ["offsetText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29rdXBGaWVsZCgnb2Zmc2V0JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lookupField_2(_self, "offset");
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ09laXNFbnRyeSglKScuZm9ybWF0KFtzZWxmLmlkZW50aWZpZXIuc3RvcmVTdHJpbmddKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("OeisEntry(%)", [_storeString_1(_identifier_1(_self))]);
  }, ["self"]),
], [
  ["then"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZmV0Y2gudGhlbihhRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _then_2(_fetch_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["withData"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZmV0Y2hFbnRyeVJlY29yZC50aGVuIHsgOmUgfAoJCQlhRnVuY3Rpb24oZS5kYXRhKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _then_2(
      _fetchEntryRecord_1(_self),
      sl.annotateFunction(function (_e) {
        /* Statements */
        return _aFunction_1(_data_1(_e));
      }, ["e"]),
    );
  }, ["self", "aFunction/1"]),
]]);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["OeisEntry"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm9laXNFbnRyaWVzLmF0SWZBYnNlbnRQdXQhKHNlbGYpIHsKCQkJdW5jaGVja2VkT2Vpc0VudHJ5KHNlbGYsIG5pbCwgbmlsKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsentPutInPlace_3(
      _oeisEntries_1(_system),
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedOeisEntry_3(_self, null, null);
      }, []),
    );
  }, ["self"]),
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
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _uniqueField_2(_self, "%A");
    }, ["self"]),
  ], [
    ["dataText"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IHMgPSBzZWxmLnVuaXF1ZUZpZWxkKCclUycpOwoJCWxldCB0ID0gc2VsZi51bmlxdWVGaWVsZE9yTmlsKCclVCcpOwoJCWxldCB1ID0gc2VsZi51bmlxdWVGaWVsZE9yTmlsKCclVScpOwoJCVtzLCB0LCB1XS5kZWxldGVNaXNzaW5nLnN0cmluZ0NhdGVuYXRlCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      let _s = _uniqueField_2(_self, "%S");
      let _t = _uniqueFieldOrNil_2(_self, "%T");
      let _u = _uniqueFieldOrNil_2(_self, "%U");
      return _stringCatenate_1(_deleteMissing_1([_s, _t, _u]));
    }, ["self"]),
  ], [
    ["field"],
    ["self", "code"],
    "eyA6c2VsZiA6Y29kZSB8CgkJbGV0IHByZWZpeCA9ICclICUgJy5mb3JtYXQoW2NvZGUsIHNlbGYuaWRlbnRpZmllcl0pOwoJCXNlbGYuc2VxdWVuY2VGaWxlTGluZXMuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmJlZ2luc1dpdGgocHJlZml4KQoJCX0uY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5kcm9wKDExTCkKCQl9Cgl9",
    sl.annotateFunction(function (_self, _code) {
      /* Statements */
      let _prefix = _format_2("% % ", [_code, _identifier_1(_self)]);
      return _collect_2(
        _select_2(
          _sequenceFileLines_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _beginsWith_2(_each, _prefix);
          }, ["each"]),
        ),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _drop_2(_each, 11n);
        }, ["each"]),
      );
    }, ["self", "code"]),
  ], [
    ["keywords"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi51bmlxdWVGaWVsZCgnJUsnKS5zcGxpdE9uKCcsJykKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _splitOn_2(_uniqueField_2(_self, "%K"), ",");
    }, ["self"]),
  ], [
    ["name"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi51bmlxdWVGaWVsZCgnJU4nKQoJfQ==",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _uniqueField_2(_self, "%N");
    }, ["self"]),
  ], [
    ["number"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5pZGVudGlmaWVyLmFsbEJ1dEZpcnN0LnBhcnNlRGVjaW1hbEludGVnZXIKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _parseDecimalInteger_1(_allButFirst_1(_identifier_1(_self)));
    }, ["self"]),
  ], [
    ["offsetText"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi51bmlxdWVGaWVsZCgnJU8nKQoJfQ==",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _uniqueField_2(_self, "%O");
    }, ["self"]),
  ], [
    ["uniqueField"],
    ["self", "code"],
    "eyA6c2VsZiA6Y29kZSB8CgkJbGV0IFtlXSA9IHNlbGYuZmllbGQoY29kZSk7CgkJZQoJfQ==",
    sl.annotateFunction(function (_self, _code) {
      /* Statements */
      let __SplVar3 = _assertIsOfSize_2(_field_2(_self, _code), 1n);
      let _e = _at_2(__SplVar3, 1n);
      return _e;
    }, ["self", "code"]),
  ], [
    ["uniqueFieldOrNil"],
    ["self", "code"],
    "eyA6c2VsZiA6Y29kZSB8CgkJbGV0IGUgPSBzZWxmLmZpZWxkKGNvZGUpOwoJCWUuc2l6ZS5jYXNlT2YoCgkJCVsKCQkJCTBMIC0+IHsgbmlsIH0sCgkJCQkxTCAtPiB7IGVbMUxdIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCd1bmlxdWVGaWVsZE9yTmlsJykKCQl9Cgl9",
    sl.annotateFunction(function (_self, _code) {
      /* Statements */
      let _e = _field_2(_self, _code);
      return _caseOf_3(
        _size_1(_e),
        [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return null;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_e, 1n);
            }, []),
          ),
        ],
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "uniqueFieldOrNil");
        }, []),
      );
    }, ["self", "code"]),
  ]],
);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["OeisSequenceFile"],
  ["self", "directoryName"],
  "eyA6c2VsZiA6ZGlyZWN0b3J5TmFtZSB8CgkJdW5jaGVja2VkT2Vpc1NlcXVlbmNlRmlsZSgKCQkJc2VsZiwKCQkJT2Vpc0VudHJ5KHNlbGYpLnJlYWRTZXF1ZW5jZUZpbGUoZGlyZWN0b3J5TmFtZSkubGluZXMKCQkpCgl9",
  sl.annotateFunction(function (_self, _directoryName) {
    /* Statements */
    return _uncheckedOeisSequenceFile_2(
      _self,
      _lines_1(_readSequenceFile_2(_OeisEntry_1(_self), _directoryName)),
    );
  }, ["self", "directoryName"]),
], [
  ["OeisSequenceFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJT2Vpc1NlcXVlbmNlRmlsZSgKCQkJc2VsZiwKCQkJc3lzdGVtLmVudmlyb25tZW50VmFyaWFibGUoJ09FSVNfREFUQScpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _OeisSequenceFile_2(
      _self,
      _environmentVariable_2(_system, "OEIS_DATA"),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["isOeisIdentifier"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNoYXJhY3RlcnM7CgkJYy5zaXplID0gN0wgJiB7CgkJCWNbMUxdID0gJ0EnICYgewoJCQkJMkwudG8oN0wpLmFsbFNhdGlzZnkgeyA6aSB8CgkJCQkJY1tpXS5pc0RpZ2l0CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _characters_1(_self);
    return _ampersand_2(
      _equalsSign_2(_size_1(_c), 7n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_at_2(_c, 1n), "A"),
          sl.annotateFunction(function () {
            /* Statements */
            return _allSatisfy_2(
              _to_2(2n, 7n),
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _isDigit_1(_at_2(_c, _i));
              }, ["i"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["oeisNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxCdXRGaXJzdC5wYXJzZURlY2ltYWxJbnRlZ2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDecimalInteger_1(_allButFirst_1(_self));
  }, ["self"]),
], [
  ["oeisParseBFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lcy5yZWplY3QgeyA6cyB8CgkJCXMuaXNFbXB0eSB8IHsKCQkJCXMuYmVnaW5zV2l0aCgnIycpCgkJCX0KCQl9LmNvbGxlY3QgeyA6cyB8CgkJCXMuc3BsaXRPbignICcpLmNvbGxlY3QgeyA6biB8CgkJCQluLnBhcnNlRGVjaW1hbEludGVnZXIKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _reject_2(
        _lines_1(_self),
        sl.annotateFunction(function (_s) {
          /* Statements */
          return _verticalLine_2(
            _isEmpty_1(_s),
            sl.annotateFunction(function () {
              /* Statements */
              return _beginsWith_2(_s, "#");
            }, []),
          );
        }, ["s"]),
      ),
      sl.annotateFunction(function (_s) {
        /* Statements */
        return _collect_2(
          _splitOn_2(_s, " "),
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _parseDecimalInteger_1(_n);
          }, ["n"]),
        );
      }, ["s"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(
  ["Integer", "@SmallInteger"],
  "OnlineEncyclopediaOfIntegerSequences",
  [[
    ["OeisEntry"],
    ["self"],
    "eyA6c2VsZiB8CgkJT2Vpc0VudHJ5KHNlbGYub2Vpc0lkZW50aWZpZXIpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _OeisEntry_1(_oeisIdentifier_1(_self));
    }, ["self"]),
  ], [
    ["oeisIdentifier"],
    ["self"],
    "eyA6c2VsZiB8CgkJJ0EnICsrIHNlbGYuaW50ZWdlclN0cmluZy5wYWRMZWZ0KFs2TF0sICcwJykKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _plusSignPlusSign_2(
        "A",
        _padLeft_3(_integerString_1(_self), [6n], "0"),
      );
    }, ["self"]),
  ]],
);
_declareMethodList_3(["System"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["splOeisEntryListing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnNwbE9laXNSZWZlcmVuY2VzOwoJCWxldCBlID0gci52YWx1ZXMuY2F0ZW5hdGUubnViLnNvcnQ7CgkJZS5kbyB7IDprIHwKCQkJbGV0IHYgPSByLnNlbGVjdCB7IDp4IHwKCQkJCXguaW5jbHVkZXMoaykKCQkJfS5rZXlzOwoJCQknLSAlOiAlJy5mb3JtYXQoCgkJCQlbCgkJCQkJaywKCQkJCQl2LmNvbGxlY3QgeyA6eCB8CgkJCQkJCSdgJWAnLmZvcm1hdChbeF0pCgkJCQkJfS5zdHJpbmdJbnRlcmNhbGF0ZSgnLCAnKQoJCQkJXQoJCQkpLnByaW50TGluZQoJCX07CgkJbmlsCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _splOeisReferences_1(_self);
    let _e = _sort_1(_nub_1(_catenate_1(_values_1(_r))));
    _do_2(
      _e,
      sl.annotateFunction(function (_k) {
        /* Statements */
        let _v = _keys_1(_select_2(
          _r,
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _includes_2(_x, _k);
          }, ["x"]),
        ));
        return _printLine_1(
          _format_2("- %: %", [
            _k,
            _stringIntercalate_2(
              _collect_2(
                _v,
                sl.annotateFunction(function (_x) {
                  /* Statements */
                  return _format_2("`%`", [_x]);
                }, ["x"]),
              ),
              ", ",
            ),
          ]),
        );
      }, ["k"]),
    );
    return null;
  }, ["self"]),
], [
  ["splOeisMethodListing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcGxPZWlzUmVmZXJlbmNlcy5rZXlzQW5kVmFsdWVzRG8geyA6ayA6diB8CgkJCSctIGAlYDogJScuZm9ybWF0KAoJCQkJWwoJCQkJCWssCgkJCQkJdi5pc0VtcHR5LmlmIHsKCQkJCQkJJy4uLicKCQkJCQl9IHsKCQkJCQkJdi51bndvcmRzCgkJCQkJfQoJCQkJXQoJCQkpLnByaW50TGluZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _keysAndValuesDo_2(
      _splOeisReferences_1(_self),
      sl.annotateFunction(function (_k, _v) {
        /* Statements */
        return _printLine_1(
          _format_2("- `%`: %", [
            _k,
            _if_3(
              _isEmpty_1(_v),
              sl.annotateFunction(function () {
                /* Statements */
                return "...";
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _unwords_1(_v);
              }, []),
            ),
          ]),
        );
      }, ["k", "v"]),
    );
  }, ["self"]),
], [
  ["splOeisReferences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NwbE9laXNSZWZlcmVuY2VzJykgewoJCQlzZWxmLmhlbHBJbmRleC5uYW1lcygnUmVmZXJlbmNlJykuY29sbGVjdCB7IDpuIHwKCQkJCWxldCByID0gc2VsZi5yZWFkSGVscEZpbGUobikub2Vpc1JlZmVyZW5jZXM7CgkJCQlyLmlmRW1wdHkgewoJCQkJCW5pbAoJCQkJfSB7CgkJCQkJbiAtPiByCgkJCQl9CgkJCX0uZGVsZXRlTWlzc2luZy5SZWNvcmQKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "splOeisReferences",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1(
          _deleteMissing_1(
            _collect_2(
              _names_2(_helpIndex_1(_self), "Reference"),
              sl.annotateFunction(function (_n) {
                /* Statements */
                let _r = _oeisReferences_1(_readHelpFile_2(_self, _n));
                return _ifEmpty_3(
                  _r,
                  sl.annotateFunction(function () {
                    /* Statements */
                    return null;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinusGreaterThanSign_2(_n, _r);
                  }, []),
                );
              }, ["n"]),
            ),
          ),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "OnlineEncyclopediaOfIntegerSequences", [[
  ["oeisBFileData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ09laXNCRmlsZURhdGEnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "OeisBFileData");
  }, ["self"]),
], [
  ["oeisEntries"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ29laXNFbnRyaWVzJykgewoJCQlNYXAoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "oeisEntries",
      sl.annotateFunction(function () {
        /* Statements */
        return _Map_0();
      }, []),
    );
  }, ["self"]),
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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _oeisFunction_1);
  }, ["self"]),
], [
  ["withoutUnstableOeisKeywords"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHVuc3RhYmxlID0gWydjaGFuZ2VkJywgJ25ldyddOwoJCXNlbGYucmVqZWN0IHsgOmVhY2ggfAoJCQl1bnN0YWJsZS5pbmNsdWRlcyhlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _unstable = ["changed", "new"];
    return _reject_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_unstable, _each);
      }, ["each"]),
    );
  }, ["self"]),
]]);
