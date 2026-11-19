sl.addType(
  false,
  "BivariatePolynomial",
  "BivariatePolynomial",
  ["@Object", "@Copy", "@Store", "@Equal"],
  ["coefficientMatrix"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BivariatePolynomial",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "BivariatePolynomial",
);

sl.copyTraitMethodsToType(
  "@Store",
  "BivariatePolynomial",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "BivariatePolynomial",
);

sl.addMethodToExistingType(
  "BivariatePolynomial",
  "BivariatePolynomial",
  "binaryBlock",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _coefficientMatrix_1(_self);
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _evaluateBivariatePolynomial_3(_m, _x, _y);
    }, ["x", "y"]);
  }, ["self"]),
  "{ :self |\n\t\tlet m = self.coefficientMatrix;\n\t\t{ :x :y |\n\t\t\tm.evaluateBivariatePolynomial(x, y)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BivariatePolynomial",
  "BivariatePolynomial",
  "degree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_shape_1(_coefficientMatrix_1(_self)), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.coefficientMatrix.shape - 1L\n\t}",
);

sl.addMethodToExistingType(
  "BivariatePolynomial",
  "BivariatePolynomial",
  "evaluate",
  ["self", "x", "y"],
  sl.annotateFunction(function (_self, _x, _y) {
    /* Statements */
    return _evaluateBivariatePolynomial_3(_coefficientMatrix_1(_self), _x, _y);
  }, ["self", "x", "y"]),
  "{ :self :x :y |\n\t\tself.coefficientMatrix.evaluateBivariatePolynomial(x, y)\n\t}",
);

sl.addMethodToExistingType(
  "BivariatePolynomial",
  "BivariatePolynomial",
  "isEqualBy",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _ampersand_2(
      _isBivariatePolynomial_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(
          _coefficientMatrix_1(_self),
          _coefficientMatrix_1(_operand),
        );
      }, []),
    );
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\toperand.isBivariatePolynomial & {\n\t\t\taBlock(self.coefficientMatrix, operand.coefficientMatrix)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BivariatePolynomial",
  "BivariatePolynomial",
  "isZero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isEmpty_1(_coefficientMatrix_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.coefficientMatrix.isEmpty\n\t}",
);

sl.addMethodToExistingType(
  "BivariatePolynomial",
  "BivariatePolynomial",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coefficientMatrixMutateInPlace_2(
      _self,
      _deepCopy_1(_coefficientMatrix_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.coefficientMatrix := self.coefficientMatrix.deepCopy\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BivariatePolynomial",
  "BivariatePolynomial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newBivariatePolynomial_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewBivariatePolynomial().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BivariatePolynomial",
  "evaluateBivariatePolynomial",
  ["coefficientMatrix", "x", "y"],
  sl.annotateFunction(function (_coefficientMatrix, _x, _y) {
    /* Statements */
    return _ifEmpty_3(
      _coefficientMatrix,
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_shape_1(_coefficientMatrix), 2n);
        let _m = _at_2(__SplVar1, 1n);
        let _n = _at_2(__SplVar1, 2n);
        let _answer = null;
        _toDo_3(
          1n,
          _m,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _r = _at_2(_coefficientMatrix, _i);
            return _toDo_3(
              1n,
              _n,
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _a = _at_2(_r, _j);
                return _ifFalse_2(
                  _isZero_1(_a),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _p = _hyphenMinus_2(_i, 1n);
                    let _q = _hyphenMinus_2(_j, 1n);
                    let _r = _which_1([
                      _hyphenMinusGreaterThanSign_2(
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _ampersand_2(
                            _equalsSign_2(_p, 0n),
                            sl.annotateFunction(function () {
                              /* Statements */
                              return _equalsSign_2(_q, 0n);
                            }, []),
                          );
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _a;
                        }, []),
                      ),
                      _hyphenMinusGreaterThanSign_2(
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _equalsSign_2(_p, 0n);
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _asterisk_2(_a, _circumflexAccent_2(_y, _q));
                        }, []),
                      ),
                      _hyphenMinusGreaterThanSign_2(
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _equalsSign_2(_q, 0n);
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _asterisk_2(_a, _circumflexAccent_2(_x, _p));
                        }, []),
                      ),
                      _hyphenMinusGreaterThanSign_2(
                        sl.annotateFunction(function () {
                          /* Statements */
                          return true;
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _asterisk_2(
                            _asterisk_2(_a, _circumflexAccent_2(_x, _p)),
                            _circumflexAccent_2(_y, _q),
                          );
                        }, []),
                      ),
                    ]);
                    return _answer = _ifNil_3(
                      _answer,
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _r;
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _plusSign_2(_answer, _r);
                      }, []),
                    );
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
        return _answer;
      }, []),
    );
  }, ["coefficientMatrix", "x", "y"]),
  "{ :coefficientMatrix :x :y |\n\t\tcoefficientMatrix.ifEmpty {\n\t\t\t0L\n\t\t} {\n\t\t\tlet [m, n] = coefficientMatrix.shape;\n\t\t\tlet answer = nil;\n\t\t\t1L.toDo(m) { :i |\n\t\t\t\tlet r = coefficientMatrix[i];\n\t\t\t\t1L.toDo(n) { :j |\n\t\t\t\t\tlet a = r[j];\n\t\t\t\t\ta.isZero.ifFalse {\n\t\t\t\t\t\tlet p = i - 1L;\n\t\t\t\t\t\tlet q = j - 1L;\n\t\t\t\t\t\tlet r = [\n\t\t\t\t\t\t\t{ p = 0L & { q = 0L } } -> { a },\n\t\t\t\t\t\t\t{ p = 0L } -> { a * (y ^ q) },\n\t\t\t\t\t\t\t{ q = 0L } -> { a * (x ^ p) },\n\t\t\t\t\t\t\t{ true } -> { a * (x ^ p) * (y ^ q) }\n\t\t\t\t\t\t].which;\n\t\t\t\t\t\tanswer := answer.ifNil { r } { answer + r }\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);
