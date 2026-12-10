_declareMethodList_3(["Integer"], "Nim", [[
  ["uncheckedNimMultiplication"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJLyogaHR0cHM6Ly93d3cubWF0aC51Y2xhLmVkdS9+dG9tL05pbVByb2QuaHRtbCAqLwoJCTxwcmltaXRpdmU6CgkJaWYgKF94IDwgMCB8fCBfeSA8IDApIHsgdGhyb3cgbmV3IEVycm9yKCduaW1NdWx0aXBsaWNhdGlvbjogbmVnYXRpdmUgdmFsdWU/Jyk7IH07CgkJbGV0IG11bCA9IGZ1bmN0aW9uKHgseSkgewoJCQlpZiAoeCA+IHkpIHtsZXQgdCA9IHg7eCA9IHk7eSA9IHQ7fQoJCQlpZiAoeCA9PSBCaWdJbnQoMCkpIHtyZXR1cm4gQmlnSW50KDApO30KCQkJaWYgKHggPT0gQmlnSW50KDEpKSB7cmV0dXJuIHk7fQoJCQlpZiAoeSA9PSBCaWdJbnQoMikpIHtyZXR1cm4gQmlnSW50KDMpO30KCQkJaWYgKHkgPT0gQmlnSW50KDMpKSB7aWYgKHggPT0gQmlnSW50KDIpKSB7cmV0dXJuIEJpZ0ludCgxKTt9IGVsc2Uge3JldHVybiBCaWdJbnQoMik7fX0KCQkJZm9yKGxldCBGID0gQmlnSW50KDQpOyAvKiAqLyA7RiA9IEYgKiBGKSB7CgkJCQlpZiAoeSA9PSBGKSB7aWYgKHggPCB5KSB7cmV0dXJuIHggKiB5O30gZWxzZSB7cmV0dXJuIEJpZ0ludCgzKSAqIHkvQmlnSW50KDIpO319CgkJCQlpZiAoeSA8IEJpZ0ludCgyKSAqIEYpIHtyZXR1cm4gbXVsKEYsIHgpXm11bCh5IC0gRiwgeCk7fQoJCQkJZm9yIChsZXQgdCA9IEJpZ0ludCgyKSAqIEY7dCA8IEYgKiBGO3QgKj0gQmlnSW50KDIpKSB7CgkJCQkJaWYgKHkgPT0gdCkgewoJCQkJCQlpZiAoeCA8IEYpIHtyZXR1cm4gbXVsKG11bCh4LCB0L0YpLCBGKTt9CgkJCQkJCWZvciAobGV0IGkgPSBGO2kgPCB0O2kgKj0gQmlnSW50KDIpKSB7CgkJCQkJCQlpZiAoeCA9PSBpKSB7cmV0dXJuIG11bChtdWwoRiwgRiksIG11bCh0L0YsIGkvRikpO30KCQkJCQkJCWlmKHggPCBCaWdJbnQoMikgKiBpKSB7cmV0dXJuIG11bCh0LCBpKV5tdWwodCwgeCAtIGkpO30KCQkJCQkJfQoJCQkJCQlpZiAoeCA9PSB0KSB7cmV0dXJuIG11bChtdWwoRiwgRiksIG11bCh0L0YsIHQvRikpO30KCQkJCQl9CgkJCQkJaWYgKHkgPCBCaWdJbnQoMikgKiB0KSB7cmV0dXJuIG11bCh0LCB4KV5tdWwoeSAtIHQsIHgpO30KCQkJCX0KCQkJfQoJCX07CgkJcmV0dXJuIG11bChfeCwgX3kpOwoJCT4KCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Primitive */
    if (_x < 0 || _y < 0) {
      throw new Error("nimMultiplication: negative value?");
    }
    let mul = function (x, y) {
      if (x > y) {
        let t = x;
        x = y;
        y = t;
      }
      if (x == BigInt(0)) return BigInt(0);
      if (x == BigInt(1)) return y;
      if (y == BigInt(2)) return BigInt(3);
      if (y == BigInt(3)) {
        if (x == BigInt(2)) return BigInt(1);
        else return BigInt(2);
      }
      for (let F = BigInt(4);; /* */ F = F * F) {
        if (y == F) {
          if (x < y) return x * y;
          else return BigInt(3) * y / BigInt(2);
        }
        if (y < BigInt(2) * F) return mul(F, x) ^ mul(y - F, x);
        for (let t = BigInt(2) * F; t < F * F; t *= BigInt(2)) {
          if (y == t) {
            if (x < F) return mul(mul(x, t / F), F);
            for (let i = F; i < t; i *= BigInt(2)) {
              if (x == i) return mul(mul(F, F), mul(t / F, i / F));
              if (x < BigInt(2) * i) return mul(t, i) ^ mul(t, x - i);
            }
            if (x == t) return mul(mul(F, F), mul(t / F, t / F));
          }
          if (y < BigInt(2) * t) return mul(t, x) ^ mul(y - t, x);
        }
      }
    };
    return mul(_x, _y);
  }, ["x", "y"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Nim", [[
  ["nimMultiplication"],
  ["x", "y"],
  "eyA6eCBJbnRlZ2VyIDp5IHwKCQl5LmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCXVuY2hlY2tlZE5pbU11bHRpcGxpY2F0aW9uKHgsIEludGVnZXIoeSkpCgkJfSB7CgkJCXkuYWRhcHRUb0ludGVnZXJBbmRBcHBseSh4LCBuaW1NdWx0aXBsaWNhdGlvbi8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    _x = _Integer_1(_x);
    return _if_3(
      _isIntegerValuedNumber_1(_y),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedNimMultiplication_2(_x, _Integer_1(_y));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_y, _x, _nimMultiplication_2);
      }, []),
    );
  }, ["x", "y"]),
], [
  ["nimPower"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IHYgPSAxTDsKCQlsZXQgcCA9IG47CgkJbGV0IGkgPSAwTDsKCQl7IDpicmVhay8wIHwKCQkJKGsuYml0QXQoaSArIDFMKSA9IDEpLmlmVHJ1ZSB7CgkJCQlrIDo9IGsgLSAoMkwgXiBpKTsKCQkJCXYgOj0gdi5uaW1NdWx0aXBsaWNhdGlvbihwKQoJCQl9OwoJCQkoayA9IDBMKS5pZlRydWUgewoJCQkJYnJlYWsoKQoJCQl9OwoJCQlwIDo9IHAubmltTXVsdGlwbGljYXRpb24ocCk7CgkJCWkgOj0gaSArIDFMCgkJfS5yZXBlYXRGb3JldmVyV2l0aEJyZWFrOwoJCXYKCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _v = 1n;
    let _p = _n;
    let _i = 0n;
    _repeatForeverWithBreak_1(sl.annotateFunction(function (_break_0) {
      sl.splArityCheck(
        _break_0,
        0,
        "Function definition: _break_0",
      ); /* Statements */
      _ifTrue_2(
        _equalsSign_2(_bitAt_2(_k, _plusSign_2(_i, 1n)), 1n),
        sl.annotateFunction(function () {
          /* Statements */
          _k = _hyphenMinus_2(_k, _circumflexAccent_2(2n, _i));
          return _v = _nimMultiplication_2(_v, _p);
        }, []),
      );
      _ifTrue_2(
        _equalsSign_2(_k, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _break_0();
        }, []),
      );
      _p = _nimMultiplication_2(_p, _p);
      return _i = _plusSign_2(_i, 1n);
    }, ["break/0"]));
    return _v;
  }, ["n", "k"]),
], [
  ["nimPowerNaive"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJeyA6eCB8CgkJCW5pbU11bHRpcGxpY2F0aW9uKHgsIG4pCgkJfS5pdGVyYXRlKDFMLCBrKQoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _iterate_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _nimMultiplication_2(_x, _n);
      }, ["x"]),
      1n,
      _k,
    );
  }, ["n", "k"]),
], [
  ["nimSquare"],
  ["x"],
  "eyA6eCB8CgkJbmltTXVsdGlwbGljYXRpb24oeCwgeCkKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _nimMultiplication_2(_x, _x);
  }, ["x"]),
], [
  ["nimSquareRoot"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEgPSBNYXAgeyA6biB8CgkJCShuID0gMEwpLmlmIHsKCQkJCTBMCgkJCX0gewoJCQkJbGV0IG0gPSBiaXRYb3IobiwgbmltU3F1YXJlKG4pKTsKCQkJCWJpdFhvcihuLCBhW21dKQoJCQl9CgkJfTsKCQlhW3hdCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _m = _bitXor_2(_n, _nimSquare_1(_n));
          return _bitXor_2(_n, _at_2(_a, _m));
        }, []),
      );
    }, ["n"]));
    return _at_2(_a, _x);
  }, ["x"]),
]]);
_declareMethodList_3(["List"], "Nim", [[
  ["nimValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLmNvbGxlY3QoYml0TGVuZ3RoLzEpLm1heDsKCQlsZXQgYiA9IHNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5pbnRlZ2VyRGlnaXRzKDJMLCBrKQoJCX07CgkJKGIuc3VtICUgMkwpLmZyb21EaWdpdHMoMkwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _max_1(_collect_2(_self, _bitLength_1));
    let _b = _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _integerDigits_3(_each, 2n, _k);
      }, ["each"]),
    );
    return _fromDigits_2(_percentSign_2(_sum_1(_b), 2n), 2n);
  }, ["self"]),
]]);
