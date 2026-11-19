sl.addType(
  false,
  "CalendarDuration",
  "CalendarDuration",
  ["@Object", "@Store", "@Equal", "@Compare"],
  ["components"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "CalendarDuration",
);

sl.copyTraitMethodsToType(
  "@Store",
  "CalendarDuration",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "CalendarDuration",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "CalendarDuration",
);

sl.addMethodToExistingType(
  "CalendarDuration",
  "CalendarDuration",
  "compare",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _components_1);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tcompareOn(self, operand, components/1)\n\t}",
);

sl.addMethodToExistingType(
  "CalendarDuration",
  "CalendarDuration",
  "days",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 3n);
  }, ["self"]),
  "{ :self |\n\t\tself.components.at(3)\n\t}",
);

sl.addMethodToExistingType(
  "CalendarDuration",
  "CalendarDuration",
  "durationString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("P%Y%M%DT%H%M%S", _components_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t'P%Y%M%DT%H%M%S'.format(\n\t\t\tself.components\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "CalendarDuration",
  "CalendarDuration",
  "hours",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 4n);
  }, ["self"]),
  "{ :self |\n\t\tself.components.at(4)\n\t}",
);

sl.addMethodToExistingType(
  "CalendarDuration",
  "CalendarDuration",
  "minutes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 5n);
  }, ["self"]),
  "{ :self |\n\t\tself.components.at(5)\n\t}",
);

sl.addMethodToExistingType(
  "CalendarDuration",
  "CalendarDuration",
  "months",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.components.at(2)\n\t}",
);

sl.addMethodToExistingType(
  "CalendarDuration",
  "CalendarDuration",
  "seconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 6n);
  }, ["self"]),
  "{ :self |\n\t\tself.components.at(6)\n\t}",
);

sl.addMethodToExistingType(
  "CalendarDuration",
  "CalendarDuration",
  "years",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.components.at(1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "CalendarDuration",
  "CalendarDuration",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_size_1(_each), 6n),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedCalendarDuration_1(_each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "CalendarDuration: invalid components");
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\t(each.size = 6).if {\n\t\t\t\tuncheckedCalendarDuration(each)\n\t\t\t} {\n\t\t\t\tself.error('CalendarDuration: invalid components')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "CalendarDuration",
  "uncheckedCalendarDuration",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newCalendarDuration_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewCalendarDuration().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "CalendarDuration",
  "isIso8601DurationString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(
      _self,
      "^P([0-9]+Y)?([0-9]+M)?([0-9]+W)?([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+(.[0-9]+)S)?)?$",
    );
  }, ["self"]),
  "{ :self |\n\t\tself.matchesRegularExpression(\n\t\t\t'^P([0-9]+Y)?([0-9]+M)?([0-9]+W)?([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+(.[0-9]+)S)?)?$'\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "CalendarDuration",
  "parseCalendarDuration",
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
        let __SplVar1 = _assertIsOfSize_2(
          _uncheckedParseIso8601DurationList_1(_self),
          7n,
        );
        let _years = _at_2(__SplVar1, 1n);
        let _months = _at_2(__SplVar1, 2n);
        let _weeks = _at_2(__SplVar1, 3n);
        let _days = _at_2(__SplVar1, 4n);
        let _hours = _at_2(__SplVar1, 5n);
        let _minutes = _at_2(__SplVar1, 6n);
        let _seconds = _at_2(__SplVar1, 7n);
        _days = _plusSign_2(_days, _asterisk_2(_weeks, 7n));
        return _CalendarDuration_1([
          _years,
          _months,
          _days,
          _hours,
          _minutes,
          _seconds,
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isIso8601DurationString.if {\n\t\t\tlet [\n\t\t\t\tyears, months, weeks, days,\n\t\t\t\thours, minutes, seconds\n\t\t\t] = self.uncheckedParseIso8601DurationList;\n\t\t\tdays := days + (weeks * 7);\n\t\t\tCalendarDuration(\n\t\t\t\t[\n\t\t\t\t\tyears, months, days,\n\t\t\t\t\thours, minutes, seconds\n\t\t\t\t]\n\t\t\t)\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "CalendarDuration",
  "parseCalendarDuration",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseCalendarDuration_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseCalendarDuration: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseCalendarDuration {\n\t\t\tself.error('String>>parseCalendarDuration: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "CalendarDuration",
  "uncheckedParseIso8601DurationList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const regex =
      /P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(\.\d+)?)S)?)?$/;
    const [_unused, years, months, weeks, days, hours, minutes, seconds] = _self
      .match(regex);
    return [years, months, weeks, days, hours, minutes, seconds].map(
      function (x) {
        return x ? Number(x) : 0;
      },
    );
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst regex = /P(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)W)?(?:(\\d+)D)?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(\\.\\d+)?)S)?)?$/;\n\t\tconst [_unused, years, months, weeks, days, hours, minutes, seconds] = _self.match(regex);\n\t\treturn [years, months, weeks, days, hours, minutes, seconds].map(function(x) {\n\t\t\treturn x ? Number(x) : 0;\n\t\t});\n\t\t>\n\t}",
);
