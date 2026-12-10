_declareType_6(
  "Residue",
  false,
  "Residue",
  ["@Object", "@Store", "@Equal", "@Compare", "@Number"],
  ["commonResidue", "modulus"],
  "Integer",
);
_declareMethodList_3(["Residue"], "Residue", [[
  ["lessThanSign"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5jb21tb25SZXNpZHVlIDwgc2VsZi5hc3NlcnRJc0NvbXBhdGlibGVPcGVyYW5kKGFOdW1iZXIpLmNvbW1vblJlc2lkdWUKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _lessThanSign_2(
      _commonResidue_1(_self),
      _commonResidue_1(_assertIsCompatibleOperand_2(_self, _aNumber)),
    );
  }, ["self", "aNumber"]),
], [
  ["adaptToIntegerAndApply"],
  ["self", "anInteger", "aFunction/2"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKAoJCQlSZXNpZHVlKAoJCQkJSW50ZWdlcihhbkludGVnZXIpLAoJCQkJc2VsZi5tb2R1bHVzCgkJCSksCgkJCXNlbGYKCQkpCgl9",
  sl.annotateFunction(function (_self, _anInteger, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anInteger, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(
      _Residue_2(_Integer_1(_anInteger), _modulus_1(_self)),
      _self,
    );
  }, ["self", "anInteger", "aFunction/2"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCWFOdW1iZXIuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLmlmIHsKCQkJc2VsZi5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KAoJCQkJSW50ZWdlcihhTnVtYmVyKSwKCQkJCWFGdW5jdGlvbi8yCgkJCSkKCQl9IHsKCQkJc2VsZi5lcnJvcignUmVzaWR1ZT4+YWRhcHRUb051bWJlckFuZEFwcGx5OiBub3QgYW4gaW50ZWdlcicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(
          _self,
          _Integer_1(_aNumber),
          _aFunction_2,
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
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["assertIsCompatibleOperand"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKAoJCQlvcGVyYW5kLmlzUmVzaWR1ZSAmIHsKCQkJCXNlbGYubW9kdWx1cyA9IG9wZXJhbmQubW9kdWx1cwoJCQl9CgkJKS5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignUmVzaWR1ZT4+YXNzZXJ0SXNDb21wYXRpYmxlUmVzaWR1ZScpCgkJfTsKCQlvcGVyYW5kCgl9",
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
], [
  ["binaryOperator"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCWFOdW1iZXIuaXNSZXNpZHVlLmlmIHsKCQkJUmVzaWR1ZSgKCQkJCWFGdW5jdGlvbigKCQkJCQlzZWxmLmNvbW1vblJlc2lkdWUsCgkJCQkJc2VsZi5hc3NlcnRJc0NvbXBhdGlibGVPcGVyYW5kKGFOdW1iZXIpLmNvbW1vblJlc2lkdWUKCQkJCSksCgkJCQlzZWxmLm1vZHVsdXMKCQkJKQoJCX0gewoJCQlhTnVtYmVyLmFkYXB0VG9SZXNpZHVlQW5kQXBwbHkoc2VsZiwgYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isResidue_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _Residue_2(
          _aFunction_2(
            _commonResidue_1(_self),
            _commonResidue_1(_assertIsCompatibleOperand_2(_self, _aNumber)),
          ),
          _modulus_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToResidueAndApply_3(_aNumber, _self, _aFunction_2);
      }, []),
    );
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["divide", "solidus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiAqIGFOdW1iZXIuaW52ZXJzZQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _asterisk_2(_self, _inverse_1(_aNumber));
  }, ["self", "aNumber"]),
], [
  ["inverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVzaWR1ZSgKCQkJc2VsZi5jb21tb25SZXNpZHVlLm1vZHVsYXJJbnZlcnNlKHNlbGYubW9kdWx1cyksCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Residue_2(
      _modularInverse_2(_commonResidue_1(_self), _modulus_1(_self)),
      _modulus_1(_self),
    );
  }, ["self"]),
], [
  ["isClose"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgPSBhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isExact"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isIntegerValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["plus", "plusSign"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5iaW5hcnlPcGVyYXRvcihhTnVtYmVyLCBwbHVzLzIpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _plus_2);
  }, ["self", "aNumber"]),
], [
  ["positiveResidue"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmNvbW1vblJlc2lkdWU7CgkJbi5pc1plcm8uaWYgewoJCQlzZWxmLm1vZHVsdXMKCQl9IHsKCQkJbgoJCX0KCX0=",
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
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_1(_self);
  }, ["self"]),
], [
  ["storeStringLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21tb25SZXNpZHVlLmNvbmNpc2VQcmludFN0cmluZwoJCSsrICdaJwoJCSsrIHNlbGYubW9kdWx1cy5jb25jaXNlUHJpbnRTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(
      _plusSignPlusSign_2(_concisePrintString_1(_commonResidue_1(_self)), "Z"),
      _concisePrintString_1(_modulus_1(_self)),
    );
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5iaW5hcnlPcGVyYXRvcihhTnVtYmVyLCBzdWJ0cmFjdC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _subtract_2);
  }, ["self", "aNumber"]),
], [
  ["times", "asterisk"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5iaW5hcnlPcGVyYXRvcihhTnVtYmVyLCB0aW1lcy8yKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _binaryOperator_3(_self, _aNumber, _times_2);
  }, ["self", "aNumber"]),
]]);
_declareMethodList_3(["Integer"], "Residue", [[
  ["Residue"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJbS5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRSZXNpZHVlKG4gJSBtLCBtKQoJCX0gewoJCQltLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkobiwgUmVzaWR1ZS8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _if_3(
      _isInteger_1(_m),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedResidue_2(_percentSign_2(_n, _m), _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_m, _n, _Residue_2);
      }, []),
    );
  }, ["n", "m"]),
]]);
_declareMethodList_3(["@Sequence"], "Residue", [[
  ["Residue"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIFJlc2lkdWUvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_operand, _self, _Residue_2);
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["List"], "Residue", [[
  ["Residue", "listToResidue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ciB8CgkJCWxldCBbbiwgbV0gPSBJbnRlZ2VyKHIpOwoJCQlSZXNpZHVlKG4sIG0pCgkJfQoJfQ==",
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
]]);
_declareMethodList_3(["@Collection"], "Residue", [[
  ["adaptToResidueAndApply"],
  ["self", "aResidue", "aFunction/2"],
  "eyA6c2VsZiA6YVJlc2lkdWUgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihhUmVzaWR1ZSwgZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aResidue, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aResidue, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_aResidue, _each);
      }, ["each"]),
    );
  }, ["self", "aResidue", "aFunction/2"]),
]]);
_declareMethodList_3(["@Number"], "Residue", [[
  ["adaptToResidueAndApply"],
  ["self", "aResidue", "aFunction/2"],
  "eyA6c2VsZiA6YVJlc2lkdWUgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCWFGdW5jdGlvbigKCQkJCWFSZXNpZHVlLAoJCQkJUmVzaWR1ZShJbnRlZ2VyKHNlbGYpLCBhUmVzaWR1ZS5tb2R1bHVzKQoJCQkpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0BOdW1iZXI+PmFkYXB0VG9SZXNpZHVlQW5kQXBwbHk6IG5vdCBpbnRlZ2VyJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aResidue, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aResidue, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(
          _aResidue,
          _Residue_2(_Integer_1(_self), _modulus_1(_aResidue)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Number>>adaptToResidueAndApply: not integer");
      }, []),
    );
  }, ["self", "aResidue", "aFunction/2"]),
]]);
_declareMethodList_3(["List"], "Residue", [[
  ["isCommonResidueVector"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLmlzTm9uTmVnYXRpdmVJbnRlZ2VyICYgewoJCQkJZWFjaCA8IG4KCQkJfQoJCX0KCX0=",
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
]]);
