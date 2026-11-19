sl.addType(
  false,
  "DateAndTime",
  "DateAndTime",
  ["@Object", "@Store", "@Equal", "@Compare"],
  ["hiddenRepresentation"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "DateAndTime",
);

sl.copyTraitMethodsToType(
  "@Store",
  "DateAndTime",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "DateAndTime",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "DateAndTime",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "Date",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Date_1([_year_1(_self), _month_1(_self), _dayOfMonth_1(_self)]);
  }, ["self"]),
  "{ :self |\n\t\tDate(\n\t\t\t[\n\t\t\t\tself.year,\n\t\t\t\tself.month,\n\t\t\t\tself.dayOfMonth\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "dateAndTimeToDate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Date_1([_year_1(_self), _month_1(_self), _dayOfMonth_1(_self)]);
  }, ["self"]),
  "{ :self |\n\t\tDate(\n\t\t\t[\n\t\t\t\tself.year,\n\t\t\t\tself.month,\n\t\t\t\tself.dayOfMonth\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "DateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "Time",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Time_1(_absoluteTime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tTime(self.absoluteTime)\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "TimeStamp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _TimeStamp_1(_absoluteTime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tTimeStamp(self.absoluteTime)\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "absoluteTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getTime() / 1000.0;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getTime() / 1000.0;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "absoluteTimeInMilliseconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getTime();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getTime();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "components",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      _year_1(_self),
      _month_1(_self),
      _dayOfMonth_1(_self),
      _hour_1(_self),
      _minute_1(_self),
      _fractionalSecond_1(_self),
    ];
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tself.year,\n\t\t\tself.month,\n\t\t\tself.dayOfMonth,\n\t\t\tself.hour,\n\t\t\tself.minute,\n\t\t\tself.fractionalSecond\n\t\t]\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "dateAndTimeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.toISOString();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.toISOString();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "dayOfMonth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCDate();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getUTCDate();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "dayOfWeek",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCDay() + 1;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getUTCDay() + 1;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "fractionalSecond",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _wholeSecond_1(_self),
      _solidus_2(_millisecond_1(_self), 1000n),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.wholeSecond + (self.millisecond / 1000)\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "hour",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCHours();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getUTCHours();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _ampersand_2(
      _isDateAndTime_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_absoluteTime_1(_self), _absoluteTime_1(_anObject));
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tanObject.isDateAndTime & {\n\t\t\taBlock(self.absoluteTime, anObject.absoluteTime)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "isLess",
  ["self", "aDate"],
  sl.annotateFunction(function (_self, _aDate) {
    /* Statements */
    return _lessThanSign_2(_absoluteTime_1(_self), _absoluteTime_1(_aDate));
  }, ["self", "aDate"]),
  "{ :self :aDate |\n\t\tself.absoluteTime < aDate.absoluteTime\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "lessThanSign",
  ["self", "aDate"],
  sl.annotateFunction(function (_self, _aDate) {
    /* Statements */
    return _lessThanSign_2(_absoluteTime_1(_self), _absoluteTime_1(_aDate));
  }, ["self", "aDate"]),
  "{ :self :aDate |\n\t\tself.absoluteTime < aDate.absoluteTime\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "localeTimeString",
  ["self", "localeName"],
  sl.annotateFunction(function (_self, _localeName) {
    /* Primitive */
    return _self.hiddenRepresentation.toLocaleTimeString(_localeName);
  }, ["self", "localeName"]),
  "{ :self :localeName |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.toLocaleTimeString(_localeName);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "millisecond",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCMilliseconds();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getUTCMilliseconds();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "minute",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCMinutes();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getUTCMinutes();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "month",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCMonth() + 1;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getUTCMonth() + 1;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "offsetWholeSeconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.round(_self.hiddenRepresentation.getTimezoneOffset() * 60);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.round(_self.hiddenRepresentation.getTimezoneOffset() * 60);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("DateAndTime(%)", [_components_1(_self)]);
  }, ["self"]),
  "{ :self |\n\t\t'DateAndTime(%)'.format(\n\t\t\t[\n\t\t\t\tself.components\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "wholeSecond",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCSeconds();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getUTCSeconds();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "DateAndTime",
  "DateAndTime",
  "year",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCFullYear();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hiddenRepresentation.getUTCFullYear();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DateAndTime",
  "DateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(
      _newDateAndTime_0(),
      _primitiveDateAndTime_1(_Float_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tnewDateAndTime().initializeSlots(\n\t\t\tFloat(self).primitiveDateAndTime\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "DateAndTime",
  "DateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(
      _newDateAndTime_0(),
      _primitiveDateAndTime_1(_Float_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tnewDateAndTime().initializeSlots(\n\t\t\tFloat(self).primitiveDateAndTime\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DateAndTime",
  "DateAndTime",
  ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  sl.annotateFunction(
    function (_year, _month, _dayOfMonth, _hour, _minute, _second) {
      /* Statements */
      return _DateAndTime_1([
        _year,
        _month,
        _dayOfMonth,
        _hour,
        _minute,
        _second,
      ]);
    },
    ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  ),
  "{ :year :month :dayOfMonth :hour :minute :second |\n\t\tDateAndTime(\n\t\t\t[year, month, dayOfMonth, hour, minute, second]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "DateAndTime",
  "DateAndTime",
  ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  sl.annotateFunction(
    function (_year, _month, _dayOfMonth, _hour, _minute, _second) {
      /* Statements */
      return _DateAndTime_1([
        _year,
        _month,
        _dayOfMonth,
        _hour,
        _minute,
        _second,
      ]);
    },
    ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  ),
  "{ :year :month :dayOfMonth :hour :minute :second |\n\t\tDateAndTime(\n\t\t\t[year, month, dayOfMonth, hour, minute, second]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DateAndTime",
  "primitiveDateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Date(_self * 1000);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Date(_self * 1000);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DateAndTime",
  "primitiveDateAndTime",
  ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  sl.annotateFunction(
    function (_year, _month, _dayOfMonth, _hour, _minute, _second) {
      /* Primitive */
      const wholeSecond = Math.trunc(_second);
      const millisecond = (_second - wholeSecond) * 1000;
      return new Date(
        Date.UTC(
          _year,
          _month - 1,
          _dayOfMonth,
          _hour,
          _minute,
          wholeSecond,
          millisecond,
        ),
      );
    },
    ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  ),
  "{ :year :month :dayOfMonth :hour :minute :second |\n\t\t<primitive:\n\t\tconst wholeSecond = Math.trunc(_second);\n\t\tconst millisecond = (_second - wholeSecond) * 1000;\n\t\treturn new Date(\n\t\t\tDate.UTC(\n\t\t\t\t_year,\n\t\t\t\t_month - 1,\n\t\t\t\t_dayOfMonth,\n\t\t\t\t_hour,\n\t\t\t\t_minute,\n\t\t\t\twholeSecond,\n\t\t\t\tmillisecond\n\t\t\t)\n\t\t);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DateAndTime",
  "DateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_aList) {
        /* Statements */
        let _floatList = _Float_1(_aList);
        let __SplVar1 = _assertIsOfSize_2(_floatList, 6n);
        let _year = _at_2(__SplVar1, 1n);
        let _month = _at_2(__SplVar1, 2n);
        let _dayOfMonth = _at_2(__SplVar1, 3n);
        let _hour = _at_2(__SplVar1, 4n);
        let _minute = _at_2(__SplVar1, 5n);
        let _second = _at_2(__SplVar1, 6n);
        return _initializeSlots_2(
          _newDateAndTime_0(),
          _primitiveDateAndTime_6(
            _year,
            _month,
            _dayOfMonth,
            _hour,
            _minute,
            _second,
          ),
        );
      }, ["aList"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :aList |\n\t\t\tlet floatList = Float(aList);\n\t\t\tlet [year, month, dayOfMonth, hour, minute, second] = floatList;\n\t\t\tnewDateAndTime().initializeSlots(\n\t\t\t\tprimitiveDateAndTime(year, month, dayOfMonth, hour, minute, second)\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DateAndTime",
  "listToDateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_aList) {
        /* Statements */
        let _floatList = _Float_1(_aList);
        let __SplVar1 = _assertIsOfSize_2(_floatList, 6n);
        let _year = _at_2(__SplVar1, 1n);
        let _month = _at_2(__SplVar1, 2n);
        let _dayOfMonth = _at_2(__SplVar1, 3n);
        let _hour = _at_2(__SplVar1, 4n);
        let _minute = _at_2(__SplVar1, 5n);
        let _second = _at_2(__SplVar1, 6n);
        return _initializeSlots_2(
          _newDateAndTime_0(),
          _primitiveDateAndTime_6(
            _year,
            _month,
            _dayOfMonth,
            _hour,
            _minute,
            _second,
          ),
        );
      }, ["aList"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :aList |\n\t\t\tlet floatList = Float(aList);\n\t\t\tlet [year, month, dayOfMonth, hour, minute, second] = floatList;\n\t\t\tnewDateAndTime().initializeSlots(\n\t\t\t\tprimitiveDateAndTime(year, month, dayOfMonth, hour, minute, second)\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "DateAndTime",
  "isDateAndTimeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _includes_2([24n, 29n], _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _matchesRegularExpression_2(
          _self,
          "^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]T[0-9][0-9]:[0-9][0-9]:[0-9][0-9](.[0-9]+)?([-+][0-9][0-9]:[0-9][0-9]|Z)?$",
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t[24 29].includes(self.size) & {\n\t\t\tself.matchesRegularExpression(\n\t\t\t\t'^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]T[0-9][0-9]:[0-9][0-9]:[0-9][0-9](.[0-9]+)?([-+][0-9][0-9]:[0-9][0-9]|Z)?$'\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "DateAndTime",
  "parseDateAndTime",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isDateAndTimeString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_2(
          _newDateAndTime_0(),
          _uncheckedParsePrimitiveDateAndTime_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isDateAndTimeString.if {\n\t\t\tnewDateAndTime().initializeSlots(\n\t\t\t\tself.uncheckedParsePrimitiveDateAndTime\n\t\t\t)\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "DateAndTime",
  "parseDateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDateAndTime_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseDateAndTime: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseDateAndTime {\n\t\t\tself.error('parseDateAndTime: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "DateAndTime",
  "uncheckedParsePrimitiveDateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Date(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Date(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "DateAndTime",
  "currentDateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(
      _newDateAndTime_0(),
      _uncheckedCurrentDateAndTime_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tnewDateAndTime().initializeSlots(\n\t\t\tself.uncheckedCurrentDateAndTime\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "DateAndTime",
  "uncheckedCurrentDateAndTime",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return new Date();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn new Date();\n\t\t>\n\t}",
);
