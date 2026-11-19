sl.addType(
  false,
  "Residue",
  "Residue",
  ["@Object", "@Store", "@Equal", "@Compare", "@Number"],
  ["commonResidue", "modulus"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Residue",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Residue",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Residue",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Residue",
);

sl.copyTraitMethodsToType(
  "@Number",
  "Residue",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "lessThanSign",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _lessThanSign_2(
      _commonResidue_1(_self),
      _commonResidue_1(_assertIsCompatibleOperand_2(_self, _aNumber)),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.commonResidue < self.assertIsCompatibleOperand(aNumber).commonResidue\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "adaptToIntegerAndApply",
  ["self", "anInteger", "aBlock/2"],
  sl.annotateFunction(function (_self, _anInteger, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anInteger, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(
      _Residue_2(_Integer_1(_anInteger), _modulus_1(_self)),
      _self,
    );
  }, ["self", "anInteger", "aBlock/2"]),
  "{ :self :anInteger :aBlock/2 |\n\t\taBlock(\n\t\t\tResidue(\n\t\t\t\tInteger(anInteger),\n\t\t\t\tself.modulus\n\t\t\t),\n\t\t\tself\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "adaptToNumberAndApply",
  ["self", "aNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aNumber, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(
          _self,
          _Integer_1(_aNumber),
          _aBlock_2,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "Residue>>adaptToNumberAndApply: not an integer",
        );
      }, []),
    );
  }, ["self", "aNumber", "aBlock/2"]),
  "{ :self :aNumber :aBlock/2 |\n\t\taNumber.isIntegerValuedNumber.if {\n\t\t\tself.adaptToIntegerAndApply(\n\t\t\t\tInteger(aNumber),\n\t\t\t\taBlock/2\n\t\t\t)\n\t\t} {\n\t\t\tself.error('Residue>>adaptToNumberAndApply: not an integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "assertIsCompatibleOperand",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    _ifFalse_2(
      _ampersand_2(
        _isResidue_1(_operand),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_modulus_1(_self), _modulus_1(_operand));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Residue>>assertIsCompatibleResidue");
      }, []),
    );
    return _operand;
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t(\n\t\t\toperand.isResidue & {\n\t\t\t\tself.modulus = operand.modulus\n\t\t\t}\n\t\t).ifFalse {\n\t\t\tself.error('Residue>>assertIsCompatibleResidue')\n\t\t};\n\t\toperand\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "binaryOperator",
  ["self", "aNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aNumber, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isResidue_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _Residue_2(
          _aBlock_2(
            _commonResidue_1(_self),
            _commonResidue_1(_assertIsCompatibleOperand_2(_self, _aNumber)),
          ),
          _modulus_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToResidueAndApply_3(_aNumber, _self, _aBlock_2);
      }, []),
    );
  }, ["self", "aNumber", "aBlock/2"]),
  "{ :self :aNumber :aBlock/2 |\n\t\taNumber.isResidue.if {\n\t\t\tResidue(\n\t\t\t\taBlock(\n\t\t\t\t\tself.commonResidue,\n\t\t\t\t\tself.assertIsCompatibleOperand(aNumber).commonResidue\n\t\t\t\t),\n\t\t\t\tself.modulus\n\t\t\t)\n\t\t} {\n\t\t\taNumber.adaptToResidueAndApply(self, aBlock/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "divide",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _asterisk_2(_self, _inverse_1(_aNumber));
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself * aNumber.inverse\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "solidus",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _asterisk_2(_self, _inverse_1(_aNumber));
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself * aNumber.inverse\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "inverse",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Residue_2(
      _modularInverse_2(_commonResidue_1(_self), _modulus_1(_self)),
      _modulus_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tResidue(\n\t\t\tself.commonResidue.modularInverse(self.modulus),\n\t\t\tself.modulus\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "isClose",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself = anObject\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "isExact",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "isIntegerValuedNumber",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "plus",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _plus_2);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.binaryOperator(aNumber, plus/2)\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "plusSign",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _plus_2);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.binaryOperator(aNumber, plus/2)\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "positiveResidue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _commonResidue_1(_self);
    return _if_3(
      _isZero_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _modulus_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.commonResidue;\n\t\tn.isZero.if {\n\t\t\tself.modulus\n\t\t} {\n\t\t\tn\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringLiteral\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "storeStringLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(
      _plusSignPlusSign_2(_concisePrintString_1(_commonResidue_1(_self)), "Z"),
      _concisePrintString_1(_modulus_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.commonResidue.concisePrintString\n\t\t++ 'Z'\n\t\t++ self.modulus.concisePrintString\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "subtract",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _subtract_2);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.binaryOperator(aNumber, subtract/2)\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "hyphenMinus",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _subtract_2);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.binaryOperator(aNumber, subtract/2)\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "times",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _times_2);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.binaryOperator(aNumber, times/2)\n\t}",
);

sl.addMethodToExistingType(
  "Residue",
  "Residue",
  "asterisk",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _times_2);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.binaryOperator(aNumber, times/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Residue",
  "Residue",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _if_3(
      _isInteger_1(_m),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedResidue_2(_n, _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_m, _n, _Residue_2);
      }, []),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\tm.isInteger.if {\n\t\t\tuncheckedResidue(n, m)\n\t\t} {\n\t\t\tm.adaptToIntegerAndApply(n, Residue/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Residue",
  "uncheckedResidue",
  ["i", "m"],
  sl.annotateFunction(function (_i, _m) {
    /* Statements */
    return _initializeSlots_3(_newResidue_0(), _percentSign_2(_i, _m), _m);
  }, ["i", "m"]),
  "{ :i :m |\n\t\tnewResidue().initializeSlots(i % m, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Residue",
  "Residue",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_operand, _self, _Residue_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.adaptToCollectionAndApply(self, Residue/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Residue",
  "Residue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_r) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_Integer_1(_r), 2n);
        let _n = _at_2(__SplVar1, 1n);
        let _m = _at_2(__SplVar1, 2n);
        return _Residue_2(_n, _m);
      }, ["r"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :r |\n\t\t\tlet [n, m] = Integer(r);\n\t\t\tResidue(n, m)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Residue",
  "listToResidue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_r) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_Integer_1(_r), 2n);
        let _n = _at_2(__SplVar1, 1n);
        let _m = _at_2(__SplVar1, 2n);
        return _Residue_2(_n, _m);
      }, ["r"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :r |\n\t\t\tlet [n, m] = Integer(r);\n\t\t\tResidue(n, m)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Residue",
  "adaptToResidueAndApply",
  ["self", "aResidue", "aBlock/2"],
  sl.annotateFunction(function (_self, _aResidue, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aResidue, _aBlock_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aBlock_2(_aResidue, _each);
      }, ["each"]),
    );
  }, ["self", "aResidue", "aBlock/2"]),
  "{ :self :aResidue :aBlock/2 |\n\t\tself.collect { :each |\n\t\t\taBlock(aResidue, each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Residue",
  "adaptToResidueAndApply",
  ["self", "aResidue", "aBlock/2"],
  sl.annotateFunction(function (_self, _aResidue, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aResidue, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(
          _aResidue,
          _Residue_2(_Integer_1(_self), _modulus_1(_aResidue)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Number>>adaptToResidueAndApply: not integer");
      }, []),
    );
  }, ["self", "aResidue", "aBlock/2"]),
  "{ :self :aResidue :aBlock/2 |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\taBlock(\n\t\t\t\taResidue,\n\t\t\t\tResidue(Integer(self), aResidue.modulus)\n\t\t\t)\n\t\t} {\n\t\t\tself.error('@Number>>adaptToResidueAndApply: not integer')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Residue",
  "isCommonResidueVector",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _allSatisfy_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ampersand_2(
          _isNonNegativeInteger_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_each, _n);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "n"]),
  "{ :self :n |\n\t\tself.allSatisfy { :each |\n\t\t\teach.isNonNegativeInteger & {\n\t\t\t\teach < n\n\t\t\t}\n\t\t}\n\t}",
);
