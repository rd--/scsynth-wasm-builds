sl.addType(
  false,
  "RelativeRange",
  "RelativeRange",
  ["@Object", "@New", "@Store", "@Equal", "@Compare"],
  ["start", "stop", "step"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "RelativeRange",
);

sl.copyTraitMethodsToType(
  "@New",
  "RelativeRange",
);

sl.copyTraitMethodsToType(
  "@Store",
  "RelativeRange",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "RelativeRange",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "RelativeRange",
);

sl.addMethodToExistingType(
  "RelativeRange",
  "RelativeRange",
  "deriveRange",
  ["self", "extent"],
  sl.annotateFunction(function (_self, _extent) {
    /* Statements */
    let _start = _start_1(_self);
    let _stop = _stop_1(_self);
    _ifTrue_2(
      _lessThanSign_2(_start, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _start = _plusSign_2(
          _hyphenMinus_2(_extent, _abs_1(_start)),
          1n,
        );
      }, []),
    );
    _ifTrue_2(
      _lessThanSign_2(_stop, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _stop = _plusSign_2(_hyphenMinus_2(_extent, _abs_1(_stop)), 1n);
      }, []),
    );
    return _Range_3(_start, _stop, _step_1(_self));
  }, ["self", "extent"]),
  "{ :self :extent |\n\t\tlet start = self.start;\n\t\tlet stop = self.stop;\n\t\t(start < 1).ifTrue {\n\t\t\tstart := extent - start.abs + 1\n\t\t};\n\t\t(stop < 1).ifTrue {\n\t\t\tstop := extent - stop.abs + 1\n\t\t};\n\t\tRange(start, stop, self.step)\n\t}",
);

sl.addMethodToExistingType(
  "RelativeRange",
  "RelativeRange",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _hasEqualSlots_3(_self, _anObject, _aBlock_2);
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tself.hasEqualSlots(anObject, aBlock/2)\n\t}",
);

sl.addMethodToExistingType(
  "RelativeRange",
  "RelativeRange",
  "isSorted",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSign_2(_stop_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.stop < 1\n\t}",
);

sl.addMethodToExistingType(
  "RelativeRange",
  "RelativeRange",
  "partIndex",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _atAll_2(_operand, _deriveRange_2(_self, _size_1(_operand)));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.atAll(self.deriveRange(operand.size))\n\t}",
);

sl.addMethodToExistingType(
  "RelativeRange",
  "RelativeRange",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "size");
  }, ["self"]),
  "{ :self |\n\t\tself.error('size')\n\t}",
);

sl.addMethodToExistingType(
  "RelativeRange",
  "RelativeRange",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _nilList_1;
  }, ["unused"]),
  "{ :unused |\n\t\tnilList/1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "RelativeRange",
  "RelativeRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isRelativeRange_3(_start, _stop, _step),
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerRange_3(_start, _stop, _step);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_4(_newRelativeRange_0(), _start, _stop, _step);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_start, _stop, _step], "RelativeRange");
      }, []),
    );
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\t(\n\t\t\tisRelativeRange(start, stop, step) & {\n\t\t\t\tisIntegerRange(start, stop, step)\n\t\t\t}\n\t\t).if {\n\t\t\tnewRelativeRange().initializeSlots(start, stop, step)\n\t\t} {\n\t\t\t[start, stop, step].error('RelativeRange')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "RelativeRange",
  "RelativeRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isRelativeRange_3(_start, _stop, _step),
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerRange_3(_start, _stop, _step);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_4(_newRelativeRange_0(), _start, _stop, _step);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_start, _stop, _step], "RelativeRange");
      }, []),
    );
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\t(\n\t\t\tisRelativeRange(start, stop, step) & {\n\t\t\t\tisIntegerRange(start, stop, step)\n\t\t\t}\n\t\t).if {\n\t\t\tnewRelativeRange().initializeSlots(start, stop, step)\n\t\t} {\n\t\t\t[start, stop, step].error('RelativeRange')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "RelativeRange",
  "isIntegerRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _allSatisfy_2([_start, _stop, _step], _isIntegerValuedNumber_1);
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\t[start stop step].allSatisfy(isIntegerValuedNumber/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "RelativeRange",
  "isIntegerRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _allSatisfy_2([_start, _stop, _step], _isIntegerValuedNumber_1);
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\t[start stop step].allSatisfy(isIntegerValuedNumber/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "RelativeRange",
  "isRelativeRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    let _relativeStart = _ampersand_2(
      _isNegative_1(_start),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPositive_1(_stop),
          sl.annotateFunction(function () {
            /* Statements */
            return _isNegative_1(_step);
          }, []),
        );
      }, []),
    );
    let _relativeStop = _ampersand_2(
      _isPositive_1(_start),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isNegative_1(_stop),
          sl.annotateFunction(function () {
            /* Statements */
            return _isPositive_1(_step);
          }, []),
        );
      }, []),
    );
    return _verticalLineVerticalLine_2(_relativeStart, _relativeStop);
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\tlet relativeStart = start.isNegative & {\n\t\t\tstop.isPositive & {\n\t\t\t\tstep.isNegative\n\t\t\t}\n\t\t};\n\t\tlet relativeStop = start.isPositive & {\n\t\t\tstop.isNegative & {\n\t\t\t\tstep.isPositive\n\t\t\t}\n\t\t};\n\t\trelativeStart || relativeStop\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "RelativeRange",
  "isRelativeRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    let _relativeStart = _ampersand_2(
      _isNegative_1(_start),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPositive_1(_stop),
          sl.annotateFunction(function () {
            /* Statements */
            return _isNegative_1(_step);
          }, []),
        );
      }, []),
    );
    let _relativeStop = _ampersand_2(
      _isPositive_1(_start),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isNegative_1(_stop),
          sl.annotateFunction(function () {
            /* Statements */
            return _isPositive_1(_step);
          }, []),
        );
      }, []),
    );
    return _verticalLineVerticalLine_2(_relativeStart, _relativeStop);
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\tlet relativeStart = start.isNegative & {\n\t\t\tstop.isPositive & {\n\t\t\t\tstep.isNegative\n\t\t\t}\n\t\t};\n\t\tlet relativeStop = start.isPositive & {\n\t\t\tstop.isNegative & {\n\t\t\t\tstep.isPositive\n\t\t\t}\n\t\t};\n\t\trelativeStart || relativeStop\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "RelativeRange",
  "rangeOrRelativeRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _if_3(
      _isRelativeRange_3(_start, _stop, _step),
      sl.annotateFunction(function () {
        /* Statements */
        return _RelativeRange_3(_start, _stop, _step);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Range_3(_start, _stop, _step);
      }, []),
    );
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\tisRelativeRange(start, stop, step).if {\n\t\t\tRelativeRange(start, stop, step)\n\t\t} {\n\t\t\tRange(start, stop, step)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "RelativeRange",
  "rangeOrRelativeRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _if_3(
      _isRelativeRange_3(_start, _stop, _step),
      sl.annotateFunction(function () {
        /* Statements */
        return _RelativeRange_3(_start, _stop, _step);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Range_3(_start, _stop, _step);
      }, []),
    );
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\tisRelativeRange(start, stop, step).if {\n\t\t\tRelativeRange(start, stop, step)\n\t\t} {\n\t\t\tRange(start, stop, step)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "RelativeRange",
  "RelativeRange",
  ["start", "stop", "step"],
  sl.annotateFunction(function (_start, _stop, _step) {
    /* Statements */
    return _adaptToCollectionAndApply_3(
      _stop,
      _start,
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _RelativeRange_3(_i, _j, _step);
      }, ["i", "j"]),
    );
  }, ["start", "stop", "step"]),
  "{ :start :stop :step |\n\t\tstop.adaptToCollectionAndApply(start) { :i :j |\n\t\t\tRelativeRange(i, j, step)\n\t\t}\n\t}",
);
