sl.addTrait("@Time", "Time");

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "inCentiseconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_inSeconds_1(_self), 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.inSeconds * 10\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "inDays",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inHours_1(_self), 24n);
  }, ["self"]),
  "{ :self |\n\t\tself.inHours / 24\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "inHours",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inMinutes_1(_self), 60n);
  }, ["self"]),
  "{ :self |\n\t\tself.inMinutes / 60\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "inJulianYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inDays_1(_self), 365.25);
  }, ["self"]),
  "{ :self |\n\t\tself.inDays / 365.25\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "inMilliseconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_inSeconds_1(_self), 1000n);
  }, ["self"]),
  "{ :self |\n\t\tself.inSeconds * 1000\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "inMinutes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inSeconds_1(_self), 60n);
  }, ["self"]),
  "{ :self |\n\t\tself.inSeconds / 60\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "inSeconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "inSeconds");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('inSeconds')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "timeInSeconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "inSeconds");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('inSeconds')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "inWeeks",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inDays_1(_self), 7n);
  }, ["self"]),
  "{ :self |\n\t\tself.inDays / 7\n\t}",
);

sl.addMethodToExistingTrait(
  "@Time",
  "Time",
  "timeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _seconds = _inSeconds_1(_self);
    return _if_3(
      _ampersand_2(
        _greaterThanSignEqualsSign_2(_seconds, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(
            _seconds,
            _asterisk_2(_asterisk_2(24n, 60n), 60n),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(
          _mixedRadixEncode_2(_seconds, [60n, 60n]),
          3n,
        );
        let _h = _at_2(__SplVar1, 1n);
        let _m = _at_2(__SplVar1, 2n);
        let _s = _at_2(__SplVar1, 3n);
        return _format_2("%:%:%.%", [
          _padLeft_3(_integerString_1(_h), [2n], "0"),
          _padLeft_3(_integerString_1(_m), [2n], "0"),
          _padLeft_3(_integerString_1(_truncate_1(_s)), [2n], "0"),
          _padLeft_3(
            _integerString_1(
              _round_1(_asterisk_2(_fractionalPart_1(_s), 1000n)),
            ),
            [3n],
            "0",
          ),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "timeString: invalid time");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet seconds = self.inSeconds;\n\t\t(\n\t\t\tseconds >= 0 & {\n\t\t\t\tseconds < (24 * 60 * 60)\n\t\t\t}\n\t\t).if {\n\t\t\tlet [h, m, s] = seconds.mixedRadixEncode([60 60]);\n\t\t\t'%:%:%.%'.format([\n\t\t\t\th.integerString.padLeft([2], '0'),\n\t\t\t\tm.integerString.padLeft([2], '0'),\n\t\t\t\ts.truncate.integerString.padLeft([2], '0'),\n\t\t\t\t(s.fractionalPart * 1000).round.integerString.padLeft([3], '0')\n\t\t\t])\n\t\t} {\n\t\t\tself.error('timeString: invalid time')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "Time",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "second");
  }, ["self"]),
  "{ :self |\n\t\tQuantity(self, 'second')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "Time",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "second");
  }, ["self"]),
  "{ :self |\n\t\tQuantity(self, 'second')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Time",
  "Time",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "second");
  }, ["self"]),
  "{ :self |\n\t\tQuantity(self, 'second')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Time",
  "isTimeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(
      _self,
      "[0-9][0-9]:[0-9][0-9]:[0-9][0-9](.[0-9]+)?Z?$",
    );
  }, ["self"]),
  "{ :self |\n\t\tself.matchesRegularExpression('[0-9][0-9]:[0-9][0-9]:[0-9][0-9](.[0-9]+)?Z?$')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Time",
  "parseTime",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isTimeString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_splitOn_2(_self, ":"), 3n);
        let _h = _at_2(__SplVar2, 1n);
        let _m = _at_2(__SplVar2, 2n);
        let _s = _at_2(__SplVar2, 3n);
        _h = _parseDecimalInteger_1(_h);
        _m = _parseDecimalInteger_1(_m);
        _s = _parseNumber_1(_s);
        return _if_3(
          _verticalLine_2(
            _lessThanSign_2(_h, 24n),
            sl.annotateFunction(function () {
              /* Statements */
              return _verticalLine_2(
                _lessThanSign_2(_m, 60n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSign_2(_s, 60n);
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _Time_1(
              _plusSign_2(
                _plusSign_2(
                  _asterisk_2(_asterisk_2(_h, 60n), 60n),
                  _asterisk_2(_m, 60n),
                ),
                _s,
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isTimeString.if {\n\t\t\tlet [h, m, s] = self.splitOn(':');\n\t\t\th := h.parseDecimalInteger;\n\t\t\tm := m.parseDecimalInteger;\n\t\t\ts := s.parseNumber;\n\t\t\t(h < 24 | { m < 60 | { s < 60 } }).if {\n\t\t\t\tTime((h * 60 * 60) + (m * 60) + s)\n\t\t\t} {\n\t\t\t\telseClause()\n\t\t\t}\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Time",
  "parseTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseTime_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseTime: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseTime {\n\t\t\tself.error('parseTime: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "anomalisticMonths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.554551));
  }, ["self"]),
  "{ :self |\n\t\t(self * 27.554551).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "anomalisticMonths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.554551));
  }, ["self"]),
  "{ :self |\n\t\t(self * 27.554551).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "anomalisticYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.259636));
  }, ["self"]),
  "{ :self |\n\t\t(self * 365.259636).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "anomalisticYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.259636));
  }, ["self"]),
  "{ :self |\n\t\t(self * 365.259636).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "centiseconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _milliseconds_1(_asterisk_2(_self, 10n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 10).milliseconds\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "centiseconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _milliseconds_1(_asterisk_2(_self, 10n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 10).milliseconds\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "days",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hours_1(_asterisk_2(_self, 24n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 24).hours\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "days",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hours_1(_asterisk_2(_self, 24n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 24).hours\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "hours",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minutes_1(_asterisk_2(_self, 60n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 60).minutes\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "hours",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minutes_1(_asterisk_2(_self, 60n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 60).minutes\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "julianYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.25));
  }, ["self"]),
  "{ :self |\n\t\t(self * 365.25).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "julianYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.25));
  }, ["self"]),
  "{ :self |\n\t\t(self * 365.25).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "milliseconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_solidus_2(_self, 1000n));
  }, ["self"]),
  "{ :self |\n\t\t(self / 1000).seconds\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "milliseconds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_solidus_2(_self, 1000n));
  }, ["self"]),
  "{ :self |\n\t\t(self / 1000).seconds\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "minutes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_asterisk_2(_self, 60n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 60).seconds\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "minutes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_asterisk_2(_self, 60n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 60).seconds\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "siderealDays",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_asterisk_2(_self, 86164.0905));
  }, ["self"]),
  "{ :self |\n\t\t(self * 86164.0905).seconds\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "siderealDays",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_asterisk_2(_self, 86164.0905));
  }, ["self"]),
  "{ :self |\n\t\t(self * 86164.0905).seconds\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "siderealMonths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.321661));
  }, ["self"]),
  "{ :self |\n\t\t(self * 27.321661).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "siderealMonths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.321661));
  }, ["self"]),
  "{ :self |\n\t\t(self * 27.321661).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "siderealYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.256363004));
  }, ["self"]),
  "{ :self |\n\t\t(self * 365.256363004).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "siderealYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.256363004));
  }, ["self"]),
  "{ :self |\n\t\t(self * 365.256363004).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "solarMonths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.321582));
  }, ["self"]),
  "{ :self |\n\t\t(self * 27.321582).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "solarMonths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.321582));
  }, ["self"]),
  "{ :self |\n\t\t(self * 27.321582).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "solarYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.24219));
  }, ["self"]),
  "{ :self |\n\t\t(self * 365.24219).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "solarYears",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.24219));
  }, ["self"]),
  "{ :self |\n\t\t(self * 365.24219).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "synodicMonths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 29.53059));
  }, ["self"]),
  "{ :self |\n\t\t(self * 29.53059).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "synodicMonths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 29.53059));
  }, ["self"]),
  "{ :self |\n\t\t(self * 29.53059).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Time",
  "weeks",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 7n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 7).days\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Time",
  "weeks",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 7n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 7).days\n\t}",
);
