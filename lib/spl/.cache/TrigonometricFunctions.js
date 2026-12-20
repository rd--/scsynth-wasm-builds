_declareMethodList_3(["Float"], "TrigonometricFunctions", [[
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oLTEuMCwgMS4wKS5pZiB7CgkJCXNlbGYudW5jaGVja2VkQXJjQ29zCgkJfSB7CgkJCUNvbXBsZXgoc2VsZiwgMC4wKS5hcmNDb3MKCQl9Cgl9",
  function (_self) {
    return _if_3(_isBetween_3(_self, -1.0, 1.0), function () {
      return _uncheckedArcCos_1(_self);
    }, function () {
      return _arcCos_1(_Complex_2(_self, 0.0));
    });
  },
], [
  ["arcCsc", "arcCosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlJbmZpbml0eQoJCX0gewoJCQkoMS4wIC8gc2VsZikuYXJjU2luCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isZero_1(_self), function () {
      return Infinity;
    }, function () {
      return _arcSin_1(_solidus_2(1.0, _self));
    });
  },
], [
  ["arcSec", "arcSecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlJbmZpbml0eQoJCX0gewoJCQkoMS4wIC8gc2VsZikuYXJjQ29zCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isZero_1(_self), function () {
      return Infinity;
    }, function () {
      return _arcCos_1(_solidus_2(1.0, _self));
    });
  },
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oLTEuMCwgMS4wKS5pZiB7CgkJCXNlbGYudW5jaGVja2VkQXJjU2luCgkJfSB7CgkJCUNvbXBsZXgoc2VsZiwgMC4wKS5hcmNTaW4KCQl9Cgl9",
  function (_self) {
    return _if_3(_isBetween_3(_self, -1.0, 1.0), function () {
      return _uncheckedArcSin_1(_self);
    }, function () {
      return _arcSin_1(_Complex_2(_self, 0.0));
    });
  },
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguYXRhbihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.atan(p1);
  },
], [
  ["arcTan"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hdGFuMihzZWxmKQoJfQ==",
  function (_self, _operand) {
    return _atan2_2(_operand, _self);
  },
], [
  ["atan2"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYoc2wuaXNKc0Zsb2F0KHAyKSkgewoJCQlyZXR1cm4gTWF0aC5hdGFuMihwMSwgcDIpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgYXRhbjIvMikKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return Math.atan2(p1, p2);
    }
    return _adaptToNumberAndApply_3(_operand, _self, _atan2_2);
  },
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguY29zKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Math.cos(p1);
  },
], [
  ["cot", "cotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi50YW4KCX0=",
  function (_self) {
    return _solidus_2(1.0, _tan_1(_self));
  },
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5zaW4KCX0=",
  function (_self) {
    return _solidus_2(1.0, _sin_1(_self));
  },
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5jb3MKCX0=",
  function (_self) {
    return _solidus_2(1.0, _cos_1(_self));
  },
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguc2luKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Math.sin(p1);
  },
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGgudGFuKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Math.tan(p1);
  },
], [
  ["uncheckedArcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguYWNvcyhwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.acos(p1);
  },
], [
  ["uncheckedArcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguYXNpbihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.asin(p1);
  },
]]);
_declareMethodList_3(["Complex"], "TrigonometricFunctions", [[
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuaW1hZ2luYXJ5ID0gMC4wKS5pZiB7CgkJCShzZWxmLnJlYWwuYWJzID4gMS4wKS5pZiB7CgkJCQlDb21wbGV4KAoJCQkJCShzZWxmLnJlYWwgPCAwLjApLmlmIHsKCQkJCQkJMS4wLnBpCgkJCQkJfSB7CgkJCQkJCTAuMAoJCQkJCX0sCgkJCQkJc2VsZi5yZWFsLmNvcHlTaWduKHNlbGYucmVhbC5hYnMuYXJjQ29zaCkKCQkJCSkKCQkJfSB7CgkJCQlDb21wbGV4KAoJCQkJCXNlbGYucmVhbC5hcmNDb3MsCgkJCQkJMC4wCgkJCQkpCgkJCX0KCQl9IHsKCQkJbGV0IHRtcCA9IChzZWxmLmFic1NxdWFyZSAtIDEuMCkgLyAyLjA7CgkJCWxldCBkZWx0YSA9IHRtcC5zcXVhcmUgKyBzZWxmLmltYWdpbmFyeS5zcXVhcmU7CgkJCWxldCBzaDJ5ID0gdG1wICsgZGVsdGEuc3FydDsKCQkJbGV0IHNoeSA9IHNoMnkuc3FydDsKCQkJbGV0IGNoMnkgPSAxLjAgKyBzaDJ5OwoJCQlsZXQgY2h5ID0gY2gyeS5zcXJ0OwoJCQlDb21wbGV4KAoJCQkJKHNlbGYucmVhbCAvIGNoeSkuYXJjQ29zLAoJCQkJc2VsZi5pbWFnaW5hcnkuY29weVNpZ24oc2h5LmFyY1NpbmgubmVnYXRlKQoJCQkpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_equalsSign_2(_imaginary_1(_self), 0.0), function () {
      return _if_3(
        _greaterThanSign_2(_abs_1(_real_1(_self)), 1.0),
        function () {
          return _Complex_2(
            _if_3(_lessThanSign_2(_real_1(_self), 0.0), function () {
              return _pi_1(1.0);
            }, function () {
              return 0.0;
            }),
            _copySign_2(_real_1(_self), _arcCosh_1(_abs_1(_real_1(_self)))),
          );
        },
        function () {
          return _Complex_2(_arcCos_1(_real_1(_self)), 0.0);
        },
      );
    }, function () {
      let _tmp = _solidus_2(_hyphenMinus_2(_absSquare_1(_self), 1.0), 2.0);
      let _delta = _plusSign_2(_square_1(_tmp), _square_1(_imaginary_1(_self)));
      let _sh2y = _plusSign_2(_tmp, _sqrt_1(_delta));
      let _shy = _sqrt_1(_sh2y);
      let _ch2y = _plusSign_2(1.0, _sh2y);
      let _chy = _sqrt_1(_ch2y);
      return _Complex_2(
        _arcCos_1(_solidus_2(_real_1(_self), _chy)),
        _copySign_2(_imaginary_1(_self), _negate_1(_arcSinh_1(_shy))),
      );
    });
  },
], [
  ["arcCsc", "arcCosecant"],
  ["z"],
  "eyA6eiB8CgkJbGV0IGEgPSAoMUowIC0gKDFKMCAvIHouc3F1YXJlKSkuc3FydDsKCQlsZXQgYiA9IChhICsgKDFJIC8geikpLmxvZzsKCQktMUkgKiBiCgl9",
  function (_z) {
    let _a = _sqrt_1(
      _hyphenMinus_2(
        _Complex_2(1.0, 0.0),
        _solidus_2(_Complex_2(1.0, 0.0), _square_1(_z)),
      ),
    );
    let _b = _log_1(_plusSign_2(_a, _solidus_2(_Complex_2(0.0, 1.0), _z)));
    return _asterisk_2(_Complex_2(0.0, -1.0), _b);
  },
], [
  ["arcSec", "arcSecant"],
  ["z"],
  "eyA6eiB8CgkJbGV0IGEgPSAoMUowIC0gKDFKMCAvIHouc3F1YXJlKSkuc3FydDsKCQlsZXQgYiA9IChhICsgKDFJIC8geikpLmxvZzsKCQkwLjUucGkgKyAoMUkgKiBiKQoJfQ==",
  function (_z) {
    let _a = _sqrt_1(
      _hyphenMinus_2(
        _Complex_2(1.0, 0.0),
        _solidus_2(_Complex_2(1.0, 0.0), _square_1(_z)),
      ),
    );
    let _b = _log_1(_plusSign_2(_a, _solidus_2(_Complex_2(0.0, 1.0), _z)));
    return _plusSign_2(_pi_1(0.5), _asterisk_2(_Complex_2(0.0, 1.0), _b));
  },
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuaW1hZ2luYXJ5ID0gMC4wKS5pZiB7CgkJCShzZWxmLnJlYWwuYWJzID4gMS4wKS5pZiB7CgkJCQlDb21wbGV4KAoJCQkJCTAuNS5waSAqIHNlbGYucmVhbC5zaWduLAoJCQkJCXNlbGYucmVhbC5jb3B5U2lnbihzZWxmLnJlYWwuYWJzLmFyY0Nvc2gpLm5lZ2F0ZQoJCQkJKQoJCQl9IHsKCQkJCUNvbXBsZXgoCgkJCQkJc2VsZi5yZWFsLmFyY1NpbiwKCQkJCQkwLjAKCQkJCSkKCQkJfQoJCX0gewoJCQlsZXQgdG1wID0gKHNlbGYuYWJzU3F1YXJlKSAtIDEuMCAvIDIuMDsKCQkJbGV0IGRlbHRhID0gdG1wLnNxdWFyZSArIHNlbGYuaW1hZ2luYXJ5LnNxdWFyZTsKCQkJbGV0IHNoMnkgPSB0bXAgKyBkZWx0YS5zcXJ0OwoJCQlsZXQgc2h5ID0gc2gyeS5zcXJ0OwoJCQlsZXQgY2gyeSA9IDEuMCArIHNoMnk7CgkJCWxldCBjaHkgPSBjaDJ5LnNxcnQ7CgkJCUNvbXBsZXgoCgkJCQkoc2VsZi5yZWFsIC8gY2h5KS5hcmNTaW4sCgkJCQlzZWxmLmltYWdpbmFyeS5jb3B5U2lnbihzaHkuYXJjU2luaCkKCQkJKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_imaginary_1(_self), 0.0), function () {
      return _if_3(
        _greaterThanSign_2(_abs_1(_real_1(_self)), 1.0),
        function () {
          return _Complex_2(
            _asterisk_2(_pi_1(0.5), _sign_1(_real_1(_self))),
            _negate_1(
              _copySign_2(_real_1(_self), _arcCosh_1(_abs_1(_real_1(_self)))),
            ),
          );
        },
        function () {
          return _Complex_2(_arcSin_1(_real_1(_self)), 0.0);
        },
      );
    }, function () {
      let _tmp = _solidus_2(_hyphenMinus_2(_absSquare_1(_self), 1.0), 2.0);
      let _delta = _plusSign_2(_square_1(_tmp), _square_1(_imaginary_1(_self)));
      let _sh2y = _plusSign_2(_tmp, _sqrt_1(_delta));
      let _shy = _sqrt_1(_sh2y);
      let _ch2y = _plusSign_2(1.0, _sh2y);
      let _chy = _sqrt_1(_ch2y);
      return _Complex_2(
        _arcSin_1(_solidus_2(_real_1(_self), _chy)),
        _copySign_2(_imaginary_1(_self), _arcSinh_1(_shy)),
      );
    });
  },
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIyID0gc2VsZi5hYnNTcXVhcmU7CgkJQ29tcGxleCgKCQkJKDEuMCAtIHIyKS5hcmNUYW4oc2VsZi5yZWFsICogMi4wKSAvIDIuMCwKCQkJKChyMiArIChzZWxmLmltYWdpbmFyeSAqIDIuMCkgKyAxLjApIC8gKHIyIC0gKHNlbGYuaW1hZ2luYXJ5ICogMi4wKSArIDEuMCkpLmxvZyAvIDQuMAoJCSkKCX0=",
  function (_self) {
    let _r2 = _absSquare_1(_self);
    return _Complex_2(
      _solidus_2(
        _arcTan_2(_hyphenMinus_2(1.0, _r2), _asterisk_2(_real_1(_self), 2.0)),
        2.0,
      ),
      _solidus_2(
        _log_1(
          _solidus_2(
            _plusSign_2(
              _plusSign_2(_r2, _asterisk_2(_imaginary_1(_self), 2.0)),
              1.0,
            ),
            _plusSign_2(
              _hyphenMinus_2(_r2, _asterisk_2(_imaginary_1(_self), 2.0)),
              1.0,
            ),
          ),
        ),
        4.0,
      ),
    );
  },
], [
  ["arcTan"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlhTnVtYmVyLmlzWmVyby5pZiB7CgkJCQlDb21wbGV4KDAuMCwgMC4wKQoJCQl9IHsKCQkJCUNvbXBsZXgoMS4wLnBpIC8gYU51bWJlci5yZWFsLmNvcHlTaWduKDIuMCksIDAuMCkKCQkJfQoJCX0gewoJCQlsZXQgYW5zd2VyID0gKGFOdW1iZXIgLyBzZWxmKS5hcmNUYW47CgkJCShzZWxmLnJlYWwgPCAwLjApLmlmIHsKCQkJCWFuc3dlciArIDEuMC5waQoJCQl9IHsKCQkJCShhbnN3ZXIucmVhbCA+IDEuMC5waSkuaWYgewoJCQkJCWFuc3dlciAtIDIuMC5waQoJCQkJfSB7CgkJCQkJYW5zd2VyCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _aNumber) {
    return _if_3(_isZero_1(_self), function () {
      return _if_3(_isZero_1(_aNumber), function () {
        return _Complex_2(0.0, 0.0);
      }, function () {
        return _Complex_2(
          _solidus_2(_pi_1(1.0), _copySign_2(_real_1(_aNumber), 2.0)),
          0.0,
        );
      });
    }, function () {
      let _answer = _arcTan_1(_solidus_2(_aNumber, _self));
      return _if_3(_lessThanSign_2(_real_1(_self), 0.0), function () {
        return _plusSign_2(_answer, _pi_1(1.0));
      }, function () {
        return _if_3(
          _greaterThanSign_2(_real_1(_answer), _pi_1(1.0)),
          function () {
            return _hyphenMinus_2(_answer, _pi_1(2.0));
          },
          function () {
            return _answer;
          },
        );
      });
    });
  },
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pLmNvc2gKCX0=",
  function (_self) {
    return _cosh_1(_i_1(_self));
  },
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5zaW4KCX0=",
  function (_self) {
    return _solidus_2(1.0, _sin_1(_self));
  },
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5jb3MKCX0=",
  function (_self) {
    return _solidus_2(1.0, _cos_1(_self));
  },
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pLnNpbmguaS5uZWdhdGUKCX0=",
  function (_self) {
    return _negate_1(_i_1(_sinh_1(_i_1(_self))));
  },
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaW4gLyBzZWxmLmNvcwoJfQ==",
  function (_self) {
    return _solidus_2(_sin_1(_self), _cos_1(_self));
  },
]]);
_declareMethodList_3(["Float", "Complex"], "TrigonometricFunctions", [[
  ["arcCot", "arcCotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEuMCAvIHNlbGYpLmFyY1RhbgoJfQ==",
  function (_self) {
    return _arcTan_1(_solidus_2(1.0, _self));
  },
], [
  ["arcHarversine", "inverseHaversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJMi4wICogc2VsZi5zcXJ0LmFyY1NpbgoJfQ==",
  function (_self) {
    return _asterisk_2(2.0, _arcSin_1(_sqrt_1(_self)));
  },
], [
  ["haversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJMC41ICogKDEuMCAtIHNlbGYuY29zKQoJfQ==",
  function (_self) {
    return _asterisk_2(0.5, _hyphenMinus_2(1.0, _cos_1(_self)));
  },
]]);
_declareMethodList_3(["@Number"], "TrigonometricFunctions", [[
  ["cosDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDkwLjAgLSAoMTgwLjAgKyBzZWxmICUgMzYwLjAgLSAxODAuMCkuYWJzKS5kZWdyZWVzVG9SYWRpYW5zLnNpbgoJfQ==",
  function (_self) {
    return _sin_1(
      _degreesToRadians_1(
        _hyphenMinus_2(
          90.0,
          _abs_1(
            _hyphenMinus_2(
              _percentSign_2(_plusSign_2(180.0, _self), 360.0),
              180.0,
            ),
          ),
        ),
      ),
    );
  },
], [
  ["sinDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDkwLjAgLSBzZWxmKS5jb3NEZWdyZWVzCgl9",
  function (_self) {
    return _cosDegrees_1(_hyphenMinus_2(90.0, _self));
  },
], [
  ["sincHistorical"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkxCgkJfSB7CgkJCXNlbGYuc2luIC8gc2VsZgoJCX0KCX0=",
  function (_self) {
    return _if_3(_isZero_1(_self), function () {
      return 1n;
    }, function () {
      return _solidus_2(_sin_1(_self), _self);
    });
  },
], [
  ["sincNormalized"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5waS5zaW5jSGlzdG9yaWNhbAoJfQ==",
  function (_self) {
    return _sincHistorical_1(_pi_1(_self));
  },
], [
  ["sobolevaModifiedTanh"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJeyA6eCB8CgkJCSgoYSAqIHgpLmV4cCAtIChiLm5lZ2F0ZSAqIHgpLmV4cCkgLyAoKGMgKiB4KS5leHAgKyAoZC5uZWdhdGUgKiB4KS5leHApCgkJfQoJfQ==",
  function (_a, _b, _c, _d) {
    return function (_x) {
      return _solidus_2(
        _hyphenMinus_2(
          _exp_1(_asterisk_2(_a, _x)),
          _exp_1(_asterisk_2(_negate_1(_b), _x)),
        ),
        _plusSign_2(
          _exp_1(_asterisk_2(_c, _x)),
          _exp_1(_asterisk_2(_negate_1(_d), _x)),
        ),
      );
    };
  },
]]);
_declareMethodList_3(["@Collection"], "TrigonometricFunctions", [[
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0Nvcy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _arcCos_1);
  },
], [
  ["arcCot", "arcCotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0NvdC8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _arcCot_1);
  },
], [
  ["arcCsc", "arcCosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0NzYy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _arcCsc_1);
  },
], [
  ["arcSec", "arcSecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1NlYy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _arcSec_1);
  },
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1Npbi8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _arcSin_1);
  },
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1Rhbi8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _arcTan_1);
  },
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvcy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _cos_1);
  },
], [
  ["cosDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvc0RlZ3JlZXMvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _cosDegrees_1);
  },
], [
  ["cot", "cotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvdC8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _cot_1);
  },
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNzYy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _csc_1);
  },
], [
  ["haversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGhhdmVyc2luZS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _haversine_1);
  },
], [
  ["inverseHaversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGludmVyc2VIYXZlcnNpbmUvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _inverseHaversine_1);
  },
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNlYy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _sec_1);
  },
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbi8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _sin_1);
  },
], [
  ["sinDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbkRlZ3JlZXMvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _sinDegrees_1);
  },
], [
  ["sincHistorical"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbmNIaXN0b3JpY2FsLzEpCgl9",
  function (_self) {
    return _collect_2(_self, _sincHistorical_1);
  },
], [
  ["sincNormalized"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbmNOb3JtYWxpemVkLzEpCgl9",
  function (_self) {
    return _collect_2(_self, _sincNormalized_1);
  },
]]);
_declareMethodList_3(["@Sequence"], "TrigonometricFunctions", [[
  ["arcTan"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIGFyY1Rhbi8yKQoJfQ==",
  function (_self, _operand) {
    return _adaptToCollectionAndApply_3(_operand, _self, _arcTan_2);
  },
], [
  ["atan2"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIGF0YW4yLzIpCgl9",
  function (_self, _operand) {
    return _adaptToCollectionAndApply_3(_operand, _self, _atan2_2);
  },
]]);
_declareMethodList_3(["@ImplicitFloat"], "TrigonometricFunctions", [[
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ29zCgl9",
  function (_self) {
    return _arcCos_1(_Float_1(_self));
  },
], [
  ["arcCot", "arcCotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ290Cgl9",
  function (_self) {
    return _arcCot_1(_Float_1(_self));
  },
], [
  ["arcCsc", "arcCosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ3NjCgl9",
  function (_self) {
    return _arcCsc_1(_Float_1(_self));
  },
], [
  ["arcSec", "arcSecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjU2VjCgl9",
  function (_self) {
    return _arcSec_1(_Float_1(_self));
  },
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjU2luCgl9",
  function (_self) {
    return _arcSin_1(_Float_1(_self));
  },
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjVGFuCgl9",
  function (_self) {
    return _arcTan_1(_Float_1(_self));
  },
], [
  ["arcTan"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJRmxvYXQoc2VsZikuYXJjVGFuKAoJCQlGbG9hdChvcGVyYW5kKQoJCSkKCX0=",
  function (_self, _operand) {
    return _arcTan_2(_Float_1(_self), _Float_1(_operand));
  },
], [
  ["atan2"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJRmxvYXQoc2VsZikuYXRhbjIoCgkJCUZsb2F0KG9wZXJhbmQpCgkJKQoJfQ==",
  function (_self, _operand) {
    return _atan2_2(_Float_1(_self), _Float_1(_operand));
  },
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY29zCgl9",
  function (_self) {
    return _cos_1(_Float_1(_self));
  },
], [
  ["cot", "cotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY290Cgl9",
  function (_self) {
    return _cot_1(_Float_1(_self));
  },
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY29zCgl9",
  function (_self) {
    return _cos_1(_Float_1(_self));
  },
], [
  ["haversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuaGF2ZXJzaW5lCgl9",
  function (_self) {
    return _haversine_1(_Float_1(_self));
  },
], [
  ["inverseHaversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuaW52ZXJzZUhhdmVyc2luZQoJfQ==",
  function (_self) {
    return _inverseHaversine_1(_Float_1(_self));
  },
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuc2VjCgl9",
  function (_self) {
    return _sec_1(_Float_1(_self));
  },
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuc2luCgl9",
  function (_self) {
    return _sin_1(_Float_1(_self));
  },
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikudGFuCgl9",
  function (_self) {
    return _tan_1(_Float_1(_self));
  },
]]);
_declareMethodList_3(["Integer"], "TrigonometricFunctions", [[
  ["cosDerivative"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgJSA0TCkuY2FzZU9mKAoJCQlbCgkJCQkwTCAtPiB7IGNvcy8xIH0sCgkJCQkxTCAtPiB7IHsgOnggfCAwLjAgLSB4LnNpbiB9IH0sCgkJCQkyTCAtPiB7IHsgOnggfCAwLjAgLSB4LmNvcyB9IH0sCgkJCQkzTCAtPiB7IHNpbi8xIH0KCQkJXQoJCSkKCX0=",
  function (_self) {
    return _caseOf_2(_percentSign_2(_self, 4n), [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _cos_1;
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return function (_x) {
          return _hyphenMinus_2(0.0, _sin_1(_x));
        };
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return function (_x) {
          return _hyphenMinus_2(0.0, _cos_1(_x));
        };
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return _sin_1;
      }),
    ]);
  },
], [
  ["sinDerivative"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgJSA0TCkuY2FzZU9mKAoJCQlbCgkJCQkwTCAtPiB7IHNpbi8xIH0sCgkJCQkxTCAtPiB7IGNvcy8xIH0sCgkJCQkyTCAtPiB7IHsgOnggfCAwLjAgLSB4LnNpbiB9IH0sCgkJCQkzTCAtPiB7IHsgOnggfCAwLjAgLSB4LmNvcyB9IH0KCQkJXQoJCSkKCX0=",
  function (_self) {
    return _caseOf_2(_percentSign_2(_self, 4n), [
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _sin_1;
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _cos_1;
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return function (_x) {
          return _hyphenMinus_2(0.0, _sin_1(_x));
        };
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return function (_x) {
          return _hyphenMinus_2(0.0, _cos_1(_x));
        };
      }),
    ]);
  },
]]);
