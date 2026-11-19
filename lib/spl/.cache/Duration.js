sl.addType(
  false,
  "Duration",
  "Duration",
  ["@Object", "@Store", "@Equal", "@Compare"],
  ["magnitude"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Duration",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Duration",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Duration",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Duration",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "Duration",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "Frequency",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Frequency_1(_reciprocal_1(_magnitude_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tFrequency(self.magnitude.reciprocal)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "Quantity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_magnitude_1(_self), "second");
  }, ["self"]),
  "{ :self |\n\t\tQuantity(self.magnitude, 'second')\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "absoluteValue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Duration_1(_abs_1(_magnitude_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tDuration(self.magnitude.abs)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "abs",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Duration_1(_abs_1(_magnitude_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tDuration(self.magnitude.abs)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "components",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _b = [24n, 60n, 60n];
    return _padLeft_3(_mixedRadixEncode_2(_magnitude_1(_self), _b), [4n], 0n);
  }, ["self"]),
  "{ :self |\n\t\tlet b = [24 60 60];\n\t\tself.magnitude.mixedRadixEncode(b).padLeft([4], 0)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "divide",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _Duration_1(_solidus_2(_magnitude_1(_self), _aNumber));
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tDuration(self.magnitude / aNumber)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "solidus",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _Duration_1(_solidus_2(_magnitude_1(_self), _aNumber));
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tDuration(self.magnitude / aNumber)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "durationString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_components_1(_self), 4n);
    let _d = _at_2(__SplVar1, 1n);
    let _h = _at_2(__SplVar1, 2n);
    let _m = _at_2(__SplVar1, 3n);
    let _s = _at_2(__SplVar1, 4n);
    return _format_2("P%DT%H%M%S", [_d, _h, _m, _s]);
  }, ["self"]),
  "{ :self |\n\t\tlet [d, h, m, s] = self.components;\n\t\t'P%DT%H%M%S'.format([d, h, m, s])\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "inSeconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _magnitude_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.magnitude\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "durationInSeconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _magnitude_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.magnitude\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "isLess",
  ["self", "aDuration"],
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _lessThanSign_2(_magnitude_1(_self), _inSeconds_1(_aDuration));
  }, ["self", "aDuration"]),
  "{ :self :aDuration |\n\t\tself.magnitude < aDuration.inSeconds\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "lessThanSign",
  ["self", "aDuration"],
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _lessThanSign_2(_magnitude_1(_self), _inSeconds_1(_aDuration));
  }, ["self", "aDuration"]),
  "{ :self :aDuration |\n\t\tself.magnitude < aDuration.inSeconds\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "isZero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_magnitude_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.magnitude = 0\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "plus",
  ["self", "aDuration"],
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _Duration_1(
      _plusSign_2(_magnitude_1(_self), _inSeconds_1(_aDuration)),
    );
  }, ["self", "aDuration"]),
  "{ :self :aDuration |\n\t\tDuration(self.magnitude + aDuration.inSeconds)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "plusSign",
  ["self", "aDuration"],
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _Duration_1(
      _plusSign_2(_magnitude_1(_self), _inSeconds_1(_aDuration)),
    );
  }, ["self", "aDuration"]),
  "{ :self :aDuration |\n\t\tDuration(self.magnitude + aDuration.inSeconds)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "subtract",
  ["self", "aDuration"],
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _Duration_1(
      _hyphenMinus_2(_magnitude_1(_self), _inSeconds_1(_aDuration)),
    );
  }, ["self", "aDuration"]),
  "{ :self :aDuration |\n\t\tDuration(self.magnitude - aDuration.inSeconds)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "hyphenMinus",
  ["self", "aDuration"],
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _Duration_1(
      _hyphenMinus_2(_magnitude_1(_self), _inSeconds_1(_aDuration)),
    );
  }, ["self", "aDuration"]),
  "{ :self :aDuration |\n\t\tDuration(self.magnitude - aDuration.inSeconds)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "times",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _Duration_1(_asterisk_2(_magnitude_1(_self), _aNumber));
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tDuration(self.magnitude * aNumber)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "asterisk",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _Duration_1(_asterisk_2(_magnitude_1(_self), _aNumber));
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tDuration(self.magnitude * aNumber)\n\t}",
);

sl.addMethodToExistingType(
  "Duration",
  "Duration",
  "unit",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "second";
  }, ["unused"]),
  "{ :unused |\n\t\t'second'\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Duration",
  "Duration",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newDuration_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewDuration().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Duration",
  "Duration",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newDuration_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewDuration().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Duration",
  "Duration",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newDuration_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewDuration().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Duration",
  "Duration",
  ["d", "h", "m", "s"],
  sl.annotateFunction(function (_d, _h, _m, _s) {
    /* Statements */
    return _Duration_1(_mixedRadixDecode_2([_d, _h, _m, _s], [24n, 60n, 60n]));
  }, ["d", "h", "m", "s"]),
  "{ :d :h :m :s |\n\t\tDuration(\n\t\t\t[d, h, m, s].mixedRadixDecode(\n\t\t\t\t[24 60 60]\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Duration",
  "Duration",
  ["d", "h", "m", "s"],
  sl.annotateFunction(function (_d, _h, _m, _s) {
    /* Statements */
    return _Duration_1(_mixedRadixDecode_2([_d, _h, _m, _s], [24n, 60n, 60n]));
  }, ["d", "h", "m", "s"]),
  "{ :d :h :m :s |\n\t\tDuration(\n\t\t\t[d, h, m, s].mixedRadixDecode(\n\t\t\t\t[24 60 60]\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Duration",
  "Duration",
  ["d", "h", "m", "s"],
  sl.annotateFunction(function (_d, _h, _m, _s) {
    /* Statements */
    return _Duration_1(_mixedRadixDecode_2([_d, _h, _m, _s], [24n, 60n, 60n]));
  }, ["d", "h", "m", "s"]),
  "{ :d :h :m :s |\n\t\tDuration(\n\t\t\t[d, h, m, s].mixedRadixDecode(\n\t\t\t\t[24 60 60]\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Duration",
  "parseDuration",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isIso8601DurationString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(
          _components_1(_parseCalendarDuration_1(_self)),
          6n,
        );
        let _years = _at_2(__SplVar2, 1n);
        let _months = _at_2(__SplVar2, 2n);
        let _days = _at_2(__SplVar2, 3n);
        let _hours = _at_2(__SplVar2, 4n);
        let _minutes = _at_2(__SplVar2, 5n);
        let _seconds = _at_2(__SplVar2, 6n);
        return _if_3(
          _greaterThanSign_2(_plusSign_2(_years, _months), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Duration_1(
              _mixedRadixDecode_2([_days, _hours, _minutes, _seconds], [
                24n,
                60n,
                60n,
              ]),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isIso8601DurationString.if {\n\t\t\tlet [\n\t\t\t\tyears,\n\t\t\t\tmonths,\n\t\t\t\tdays,\n\t\t\t\thours,\n\t\t\t\tminutes,\n\t\t\t\tseconds\n\t\t\t] = self.parseCalendarDuration.components;\n\t\t\t(years + months > 0).if {\n\t\t\t\telseClause()\n\t\t\t} {\n\t\t\t\tDuration(\n\t\t\t\t\t[days, hours, minutes, seconds].mixedRadixDecode([24 60 60])\n\t\t\t\t)\n\t\t\t}\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Duration",
  "parseDuration",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDuration_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseDuration: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseDuration {\n\t\t\tself.error('String>>parseDuration: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Duration",
  "localTimeZoneOffset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minutes_1(_localTimeZoneOffsetInMinutes_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself\n\t\t.localTimeZoneOffsetInMinutes\n\t\t.minutes\n\t}",
);
