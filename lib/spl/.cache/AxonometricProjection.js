sl.addType(
  false,
  "AxonometricProjection",
  "AxonometricProjection",
  ["@Object", "@Equal"],
  ["xRadius", "xTheta", "yRadius", "yTheta", "zRadius", "zTheta"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "AxonometricProjection",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "AxonometricProjection",
);

sl.addMethodToExistingType(
  "AxonometricProjection",
  "AxonometricProjection",
  "polarCoordinates",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [[_xRadius_1(_self), _xTheta_1(_self)], [
      _yRadius_1(_self),
      _yTheta_1(_self),
    ], [_zRadius_1(_self), _zTheta_1(_self)]];
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tself.xRadius self.xTheta;\n\t\t\tself.yRadius self.yTheta;\n\t\t\tself.zRadius self.zTheta\n\t\t]\n\t}",
);

sl.addMethodToExistingType(
  "AxonometricProjection",
  "AxonometricProjection",
  "transformationMatrix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [[
      _asterisk_2(_xRadius_1(_self), _cos_1(_xTheta_1(_self))),
      _asterisk_2(_yRadius_1(_self), _cos_1(_yTheta_1(_self))),
      _asterisk_2(_zRadius_1(_self), _cos_1(_zTheta_1(_self))),
    ], [
      _asterisk_2(_xRadius_1(_self), _sin_1(_xTheta_1(_self))),
      _asterisk_2(_yRadius_1(_self), _sin_1(_yTheta_1(_self))),
      _asterisk_2(_zRadius_1(_self), _sin_1(_zTheta_1(_self))),
    ], [0n, 0n, 0n]];
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\t[\n\t\t\t\tself.xRadius * self.xTheta.cos,\n\t\t\t\tself.yRadius * self.yTheta.cos,\n\t\t\t\tself.zRadius * self.zTheta.cos\n\t\t\t],\n\t\t\t[\n\t\t\t\tself.xRadius * self.xTheta.sin,\n\t\t\t\tself.yRadius * self.yTheta.sin,\n\t\t\t\tself.zRadius * self.zTheta.sin\n\t\t\t],\n\t\t\t[\n\t\t\t\t0,\n\t\t\t\t0,\n\t\t\t\t0\n\t\t\t]\n\t\t]\n\t}",
);

sl.addMethodToExistingType(
  "AxonometricProjection",
  "AxonometricProjection",
  "unaryBlock",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _matrix = _transformationMatrix_1(_self);
    return sl.annotateFunction(function (_aVector) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(_dot_2(_matrix, _aVector), 3n);
      let _x = _at_2(__SplVar1, 1n);
      let _y = _at_2(__SplVar1, 2n);
      let __SplUnused3 = _at_2(__SplVar1, 3n);
      return [_x, _y];
    }, ["aVector"]);
  }, ["self"]),
  "{ :self |\n\t\tlet matrix = self.transformationMatrix;\n\t\t{ :aVector |\n\t\t\tlet [x, y, _] = matrix.dot(aVector);\n\t\t\t[x, y]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "AxonometricProjection",
  "AxonometricProjection",
  ["gamma", "beta", "alpha", "z", "y", "x"],
  sl.annotateFunction(function (_gamma, _beta, _alpha, _z, _y, _x) {
    /* Statements */
    return _initializeSlots_7(
      _newAxonometricProjection_0(),
      _x,
      _hyphenMinus_2(_pi_1(1n), _alpha),
      _y,
      _plusSign_2(_pi_1(0.5), _beta),
      _z,
      _gamma,
    );
  }, ["gamma", "beta", "alpha", "z", "y", "x"]),
  "{ :gamma :beta :alpha :z :y :x |\n\t\tnewAxonometricProjection()\n\t\t.initializeSlots(\n\t\t\tx, 1.pi - alpha,\n\t\t\ty, 0.5.pi + beta,\n\t\t\tz, gamma\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "AxonometricProjection",
  "AxonometricProjection",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar2, 1n);
    let _y = _at_2(__SplVar2, 2n);
    let _z = _at_2(__SplVar2, 3n);
    return _initializeSlots_7(
      _newAxonometricProjection_0(),
      _at_2(_x, 1n),
      _at_2(_x, 2n),
      _at_2(_y, 1n),
      _at_2(_y, 2n),
      _at_2(_z, 1n),
      _at_2(_z, 2n),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [x, y, z] = self;\n\t\tnewAxonometricProjection()\n\t\t.initializeSlots(\n\t\t\tx[1], x[2],\n\t\t\ty[1], y[2],\n\t\t\tz[1], z[2]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "AxonometricProjection",
  "namedAxonometricProjection",
  ["self", "alpha"],
  sl.annotateFunction(function (_self, _alpha) {
    /* Statements */
    return _caseOf_3(
      _self,
      [_hyphenMinusGreaterThanSign_2(
        "CabinetOblique",
        sl.annotateFunction(function () {
          /* Statements */
          return _AxonometricProjection_6(
            _alpha,
            0n,
            0n,
            _solidus_2(1n, 2n),
            1n,
            1n,
          );
        }, []),
      )],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedAxonometricProjection: alpha");
      }, []),
    );
  }, ["self", "alpha"]),
  "{ :self :alpha |\n\t\tself.caseOf([\n\t\t\t'CabinetOblique' -> { AxonometricProjection(alpha, 0, 0, 1 / 2, 1, 1) }\n\t\t]) {\n\t\t\tself.error('namedAxonometricProjection: alpha')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "AxonometricProjection",
  "namedAxonometricProjection",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          "CavalierOblique",
          sl.annotateFunction(function () {
            /* Statements */
            return _AxonometricProjection_6(
              _pi_1(_Fraction_2(1n, 4n)),
              0n,
              0n,
              1n,
              1n,
              1n,
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Isometric",
          sl.annotateFunction(function () {
            /* Statements */
            return _AxonometricProjection_6(
              _pi_1(_Fraction_2(1n, 6n)),
              0n,
              _pi_1(_Fraction_2(1n, 6n)),
              1n,
              1n,
              1n,
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Planometric",
          sl.annotateFunction(function () {
            /* Statements */
            return _AxonometricProjection_6(
              _pi_1(_Fraction_2(1n, 5n)),
              0n,
              _pi_1(_Fraction_2(1n, 4n)),
              1n,
              1n,
              1n,
            );
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedAxonometricProjection");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.caseOf([\n\t\t\t'CavalierOblique' -> { AxonometricProjection(1/4.pi, 0, 0, 1, 1, 1) },\n\t\t\t'Isometric' -> { AxonometricProjection(1/6.pi, 0, 1/6.pi, 1, 1, 1) },\n\t\t\t'Planometric' -> { AxonometricProjection(1/5.pi, 0, 1/4.pi, 1, 1, 1) }\n\t\t]) {\n\t\t\tself.error('namedAxonometricProjection')\n\t\t}\n\t}",
);
