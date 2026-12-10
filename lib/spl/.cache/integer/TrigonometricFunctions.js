_declareMethodList_3(["Float"], "TrigonometricFunctions", [[
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oLTEuMCwgMS4wKS5pZiB7CgkJCXNlbGYudW5jaGVja2VkQXJjQ29zCgkJfSB7CgkJCUNvbXBsZXgoc2VsZiwgMC4wKS5hcmNDb3MKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, -1.0, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedArcCos_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcCos_1(_Complex_2(_self, 0.0));
      }, []),
    );
  }, ["self"]),
], [
  ["arcCsc", "arcCosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlJbmZpbml0eQoJCX0gewoJCQkoMS4wIC8gc2VsZikuYXJjU2luCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcSin_1(_solidus_2(1.0, _self));
      }, []),
    );
  }, ["self"]),
], [
  ["arcSec", "arcSecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlJbmZpbml0eQoJCX0gewoJCQkoMS4wIC8gc2VsZikuYXJjQ29zCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcCos_1(_solidus_2(1.0, _self));
      }, []),
    );
  }, ["self"]),
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oLTEuMCwgMS4wKS5pZiB7CgkJCXNlbGYudW5jaGVja2VkQXJjU2luCgkJfSB7CgkJCUNvbXBsZXgoc2VsZiwgMC4wKS5hcmNTaW4KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, -1.0, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedArcSin_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcSin_1(_Complex_2(_self, 0.0));
      }, []),
    );
  }, ["self"]),
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTWF0aC5hdGFuKF9zZWxmKQoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.atan(_self);
  }, ["self"]),
], [
  ["arcTan"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hdGFuMihzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _atan2_2(_operand, _self);
  }, ["self", "operand"]),
], [
  ["atan2"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gTWF0aC5hdGFuMihfc2VsZiwgX29wZXJhbmQpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgYXRhbjIvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return Math.atan2(_self, _operand);
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _atan2_2);
  }, ["self", "operand"]),
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTWF0aC5jb3MoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.cos(_self);
  }, ["self"]),
], [
  ["cot", "cotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi50YW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _tan_1(_self));
  }, ["self"]),
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5zaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sin_1(_self));
  }, ["self"]),
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5jb3MKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cos_1(_self));
  }, ["self"]),
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTWF0aC5zaW4oX3NlbGYpCgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.sin(_self);
  }, ["self"]),
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTWF0aC50YW4oX3NlbGYpCgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.tan(_self);
  }, ["self"]),
], [
  ["uncheckedArcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTWF0aC5hY29zKF9zZWxmKQoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.acos(_self);
  }, ["self"]),
], [
  ["uncheckedArcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTWF0aC5hc2luKF9zZWxmKQoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.asin(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Complex"], "TrigonometricFunctions", [[
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuaW1hZ2luYXJ5ID0gMC4wKS5pZiB7CgkJCShzZWxmLnJlYWwuYWJzID4gMS4wKS5pZiB7CgkJCQlDb21wbGV4KAoJCQkJCShzZWxmLnJlYWwgPCAwLjApLmlmIHsKCQkJCQkJMS4wLnBpCgkJCQkJfSB7CgkJCQkJCTAuMAoJCQkJCX0sCgkJCQkJc2VsZi5yZWFsLmNvcHlTaWduKHNlbGYucmVhbC5hYnMuYXJjQ29zaCkKCQkJCSkKCQkJfSB7CgkJCQlDb21wbGV4KAoJCQkJCXNlbGYucmVhbC5hcmNDb3MsCgkJCQkJMC4wCgkJCQkpCgkJCX0KCQl9IHsKCQkJbGV0IHRtcCA9IChzZWxmLmFic1NxdWFyZSAtIDEuMCkgLyAyLjA7CgkJCWxldCBkZWx0YSA9IHRtcC5zcXVhcmUgKyBzZWxmLmltYWdpbmFyeS5zcXVhcmU7CgkJCWxldCBzaDJ5ID0gdG1wICsgZGVsdGEuc3FydDsKCQkJbGV0IHNoeSA9IHNoMnkuc3FydDsKCQkJbGV0IGNoMnkgPSAxLjAgKyBzaDJ5OwoJCQlsZXQgY2h5ID0gY2gyeS5zcXJ0OwoJCQlDb21wbGV4KAoJCQkJKHNlbGYucmVhbCAvIGNoeSkuYXJjQ29zLAoJCQkJc2VsZi5pbWFnaW5hcnkuY29weVNpZ24oc2h5LmFyY1NpbmgubmVnYXRlKQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_imaginary_1(_self), 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_abs_1(_real_1(_self)), 1.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(
              _if_3(
                _lessThanSign_2(_real_1(_self), 0.0),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _pi_1(1.0);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return 0.0;
                }, []),
              ),
              _copySign_2(_real_1(_self), _arcCosh_1(_abs_1(_real_1(_self)))),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(_arcCos_1(_real_1(_self)), 0.0);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _tmp = _solidus_2(_hyphenMinus_2(_absSquare_1(_self), 1.0), 2.0);
        let _delta = _plusSign_2(
          _square_1(_tmp),
          _square_1(_imaginary_1(_self)),
        );
        let _sh2y = _plusSign_2(_tmp, _sqrt_1(_delta));
        let _shy = _sqrt_1(_sh2y);
        let _ch2y = _plusSign_2(1.0, _sh2y);
        let _chy = _sqrt_1(_ch2y);
        return _Complex_2(
          _arcCos_1(_solidus_2(_real_1(_self), _chy)),
          _copySign_2(_imaginary_1(_self), _negate_1(_arcSinh_1(_shy))),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["arcCsc", "arcCosecant"],
  ["z"],
  "eyA6eiB8CgkJbGV0IGEgPSAoMUowIC0gKDFKMCAvIHouc3F1YXJlKSkuc3FydDsKCQlsZXQgYiA9IChhICsgKDFJIC8geikpLmxvZzsKCQktMUkgKiBiCgl9",
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _a = _sqrt_1(
      _hyphenMinus_2(
        _Complex_2(1.0, 0.0),
        _solidus_2(_Complex_2(1.0, 0.0), _square_1(_z)),
      ),
    );
    let _b = _log_1(_plusSign_2(_a, _solidus_2(_Complex_2(0.0, 1.0), _z)));
    return _asterisk_2(_Complex_2(0.0, -1.0), _b);
  }, ["z"]),
], [
  ["arcSec", "arcSecant"],
  ["z"],
  "eyA6eiB8CgkJbGV0IGEgPSAoMUowIC0gKDFKMCAvIHouc3F1YXJlKSkuc3FydDsKCQlsZXQgYiA9IChhICsgKDFJIC8geikpLmxvZzsKCQkwLjUucGkgKyAoMUkgKiBiKQoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _a = _sqrt_1(
      _hyphenMinus_2(
        _Complex_2(1.0, 0.0),
        _solidus_2(_Complex_2(1.0, 0.0), _square_1(_z)),
      ),
    );
    let _b = _log_1(_plusSign_2(_a, _solidus_2(_Complex_2(0.0, 1.0), _z)));
    return _plusSign_2(_pi_1(0.5), _asterisk_2(_Complex_2(0.0, 1.0), _b));
  }, ["z"]),
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuaW1hZ2luYXJ5ID0gMC4wKS5pZiB7CgkJCShzZWxmLnJlYWwuYWJzID4gMS4wKS5pZiB7CgkJCQlDb21wbGV4KAoJCQkJCTAuNS5waSAqIHNlbGYucmVhbC5zaWduLAoJCQkJCXNlbGYucmVhbC5jb3B5U2lnbihzZWxmLnJlYWwuYWJzLmFyY0Nvc2gpLm5lZ2F0ZQoJCQkJKQoJCQl9IHsKCQkJCUNvbXBsZXgoCgkJCQkJc2VsZi5yZWFsLmFyY1NpbiwKCQkJCQkwLjAKCQkJCSkKCQkJfQoJCX0gewoJCQlsZXQgdG1wID0gKHNlbGYuYWJzU3F1YXJlKSAtIDEuMCAvIDIuMDsKCQkJbGV0IGRlbHRhID0gdG1wLnNxdWFyZSArIHNlbGYuaW1hZ2luYXJ5LnNxdWFyZTsKCQkJbGV0IHNoMnkgPSB0bXAgKyBkZWx0YS5zcXJ0OwoJCQlsZXQgc2h5ID0gc2gyeS5zcXJ0OwoJCQlsZXQgY2gyeSA9IDEuMCArIHNoMnk7CgkJCWxldCBjaHkgPSBjaDJ5LnNxcnQ7CgkJCUNvbXBsZXgoCgkJCQkoc2VsZi5yZWFsIC8gY2h5KS5hcmNTaW4sCgkJCQlzZWxmLmltYWdpbmFyeS5jb3B5U2lnbihzaHkuYXJjU2luaCkKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_imaginary_1(_self), 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_abs_1(_real_1(_self)), 1.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(
              _asterisk_2(_pi_1(0.5), _sign_1(_real_1(_self))),
              _negate_1(
                _copySign_2(_real_1(_self), _arcCosh_1(_abs_1(_real_1(_self)))),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(_arcSin_1(_real_1(_self)), 0.0);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _tmp = _solidus_2(_hyphenMinus_2(_absSquare_1(_self), 1.0), 2.0);
        let _delta = _plusSign_2(
          _square_1(_tmp),
          _square_1(_imaginary_1(_self)),
        );
        let _sh2y = _plusSign_2(_tmp, _sqrt_1(_delta));
        let _shy = _sqrt_1(_sh2y);
        let _ch2y = _plusSign_2(1.0, _sh2y);
        let _chy = _sqrt_1(_ch2y);
        return _Complex_2(
          _arcSin_1(_solidus_2(_real_1(_self), _chy)),
          _copySign_2(_imaginary_1(_self), _arcSinh_1(_shy)),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIyID0gc2VsZi5hYnNTcXVhcmU7CgkJQ29tcGxleCgKCQkJKDEuMCAtIHIyKS5hcmNUYW4oc2VsZi5yZWFsICogMi4wKSAvIDIuMCwKCQkJKChyMiArIChzZWxmLmltYWdpbmFyeSAqIDIuMCkgKyAxLjApIC8gKHIyIC0gKHNlbGYuaW1hZ2luYXJ5ICogMi4wKSArIDEuMCkpLmxvZyAvIDQuMAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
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
  }, ["self"]),
], [
  ["arcTan"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlhTnVtYmVyLmlzWmVyby5pZiB7CgkJCQlDb21wbGV4KDAuMCwgMC4wKQoJCQl9IHsKCQkJCUNvbXBsZXgoMS4wLnBpIC8gYU51bWJlci5yZWFsLmNvcHlTaWduKDIuMCksIDAuMCkKCQkJfQoJCX0gewoJCQlsZXQgYW5zd2VyID0gKGFOdW1iZXIgLyBzZWxmKS5hcmNUYW47CgkJCShzZWxmLnJlYWwgPCAwLjApLmlmIHsKCQkJCWFuc3dlciArIDEuMC5waQoJCQl9IHsKCQkJCShhbnN3ZXIucmVhbCA+IDEuMC5waSkuaWYgewoJCQkJCWFuc3dlciAtIDIuMC5waQoJCQkJfSB7CgkJCQkJYW5zd2VyCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isZero_1(_aNumber),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(0.0, 0.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(
              _solidus_2(_pi_1(1.0), _copySign_2(_real_1(_aNumber), 2.0)),
              0.0,
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _arcTan_1(_solidus_2(_aNumber, _self));
        return _if_3(
          _lessThanSign_2(_real_1(_self), 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_answer, _pi_1(1.0));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(_real_1(_answer), _pi_1(1.0)),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(_answer, _pi_1(2.0));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pLmNvc2gKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosh_1(_i_1(_self));
  }, ["self"]),
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5zaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sin_1(_self));
  }, ["self"]),
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5jb3MKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cos_1(_self));
  }, ["self"]),
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pLnNpbmguaS5uZWdhdGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _negate_1(_i_1(_sinh_1(_i_1(_self))));
  }, ["self"]),
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaW4gLyBzZWxmLmNvcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_sin_1(_self), _cos_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Complex"], "TrigonometricFunctions", [[
  ["arcCot", "arcCotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEuMCAvIHNlbGYpLmFyY1RhbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTan_1(_solidus_2(1.0, _self));
  }, ["self"]),
], [
  ["arcHarversine", "inverseHaversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJMi4wICogc2VsZi5zcXJ0LmFyY1NpbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(2.0, _arcSin_1(_sqrt_1(_self)));
  }, ["self"]),
], [
  ["haversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJMC41ICogKDEuMCAtIHNlbGYuY29zKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(0.5, _hyphenMinus_2(1.0, _cos_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "TrigonometricFunctions", [[
  ["cosDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDkwLjAgLSAoMTgwLjAgKyBzZWxmICUgMzYwLjAgLSAxODAuMCkuYWJzKS5kZWdyZWVzVG9SYWRpYW5zLnNpbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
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
  }, ["self"]),
], [
  ["sinDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDkwLjAgLSBzZWxmKS5jb3NEZWdyZWVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosDegrees_1(_hyphenMinus_2(90.0, _self));
  }, ["self"]),
], [
  ["sincHistorical"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkxCgkJfSB7CgkJCXNlbGYuc2luIC8gc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_sin_1(_self), _self);
      }, []),
    );
  }, ["self"]),
], [
  ["sincNormalized"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5waS5zaW5jSGlzdG9yaWNhbAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sincHistorical_1(_pi_1(_self));
  }, ["self"]),
], [
  ["sobolevaModifiedTanh"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJeyA6eCB8CgkJCSgoYSAqIHgpLmV4cCAtIChiLm5lZ2F0ZSAqIHgpLmV4cCkgLyAoKGMgKiB4KS5leHAgKyAoZC5uZWdhdGUgKiB4KS5leHApCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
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
    }, ["x"]);
  }, ["a", "b", "c", "d"]),
]]);
_declareMethodList_3(["@Collection"], "TrigonometricFunctions", [[
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0Nvcy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCos_1);
  }, ["self"]),
], [
  ["arcCot", "arcCotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0NvdC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCot_1);
  }, ["self"]),
], [
  ["arcCsc", "arcCosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0NzYy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCsc_1);
  }, ["self"]),
], [
  ["arcSec", "arcSecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1NlYy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSec_1);
  }, ["self"]),
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1Npbi8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSin_1);
  }, ["self"]),
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1Rhbi8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcTan_1);
  }, ["self"]),
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvcy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cos_1);
  }, ["self"]),
], [
  ["cosDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvc0RlZ3JlZXMvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cosDegrees_1);
  }, ["self"]),
], [
  ["cot", "cotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvdC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cot_1);
  }, ["self"]),
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNzYy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _csc_1);
  }, ["self"]),
], [
  ["haversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGhhdmVyc2luZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _haversine_1);
  }, ["self"]),
], [
  ["inverseHaversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGludmVyc2VIYXZlcnNpbmUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _inverseHaversine_1);
  }, ["self"]),
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNlYy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sec_1);
  }, ["self"]),
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbi8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sin_1);
  }, ["self"]),
], [
  ["sinDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbkRlZ3JlZXMvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sinDegrees_1);
  }, ["self"]),
], [
  ["sincHistorical"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbmNIaXN0b3JpY2FsLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sincHistorical_1);
  }, ["self"]),
], [
  ["sincNormalized"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbmNOb3JtYWxpemVkLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sincNormalized_1);
  }, ["self"]),
]]);
_declareMethodList_3(["@Sequence"], "TrigonometricFunctions", [[
  ["arcTan"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIGFyY1Rhbi8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_operand, _self, _arcTan_2);
  }, ["self", "operand"]),
], [
  ["atan2"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIGF0YW4yLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_operand, _self, _atan2_2);
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["@ImplicitFloat"], "TrigonometricFunctions", [[
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ29zCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCos_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcCot", "arcCotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ290Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCot_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcCsc", "arcCosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ3NjCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCsc_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcSec", "arcSecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjU2VjCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSec_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjU2luCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSin_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjVGFuCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTan_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcTan"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJRmxvYXQoc2VsZikuYXJjVGFuKAoJCQlGbG9hdChvcGVyYW5kKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _arcTan_2(_Float_1(_self), _Float_1(_operand));
  }, ["self", "operand"]),
], [
  ["atan2"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJRmxvYXQoc2VsZikuYXRhbjIoCgkJCUZsb2F0KG9wZXJhbmQpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _atan2_2(_Float_1(_self), _Float_1(_operand));
  }, ["self", "operand"]),
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY29zCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cos_1(_Float_1(_self));
  }, ["self"]),
], [
  ["cot", "cotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY290Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cot_1(_Float_1(_self));
  }, ["self"]),
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY29zCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cos_1(_Float_1(_self));
  }, ["self"]),
], [
  ["haversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuaGF2ZXJzaW5lCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _haversine_1(_Float_1(_self));
  }, ["self"]),
], [
  ["inverseHaversine"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuaW52ZXJzZUhhdmVyc2luZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _inverseHaversine_1(_Float_1(_self));
  }, ["self"]),
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuc2VjCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sec_1(_Float_1(_self));
  }, ["self"]),
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuc2luCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sin_1(_Float_1(_self));
  }, ["self"]),
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikudGFuCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tan_1(_Float_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "TrigonometricFunctions", [[
  ["cosDerivative"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgJSA0TCkuY2FzZU9mKAoJCQlbCgkJCQkwTCAtPiB7IGNvcy8xIH0sCgkJCQkxTCAtPiB7IHsgOnggfCAwLjAgLSB4LnNpbiB9IH0sCgkJCQkyTCAtPiB7IHsgOnggfCAwLjAgLSB4LmNvcyB9IH0sCgkJCQkzTCAtPiB7IHNpbi8xIH0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_percentSign_2(_self, 4n), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _cos_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _sin_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _cos_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _sin_1;
        }, []),
      ),
    ]);
  }, ["self"]),
], [
  ["sinDerivative"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgJSA0TCkuY2FzZU9mKAoJCQlbCgkJCQkwTCAtPiB7IHNpbi8xIH0sCgkJCQkxTCAtPiB7IGNvcy8xIH0sCgkJCQkyTCAtPiB7IHsgOnggfCAwLjAgLSB4LnNpbiB9IH0sCgkJCQkzTCAtPiB7IHsgOnggfCAwLjAgLSB4LmNvcyB9IH0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_percentSign_2(_self, 4n), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _sin_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _cos_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _sin_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _cos_1(_x));
          }, ["x"]);
        }, []),
      ),
    ]);
  }, ["self"]),
]]);
