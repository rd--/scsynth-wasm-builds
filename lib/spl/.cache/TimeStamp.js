sl.addType(
  false,
  "TimeStamp",
  "TimeStamp",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare"],
  ["absoluteTime"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "TimeStamp",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "TimeStamp",
);

sl.copyTraitMethodsToType(
  "@Store",
  "TimeStamp",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "TimeStamp",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "TimeStamp",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "Date",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Date_1(_absoluteTime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDate(self.absoluteTime)\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "timeStampToDate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Date_1(_absoluteTime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDate(self.absoluteTime)\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "DateAndTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _DateAndTime_1(_absoluteTime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDateAndTime(self.absoluteTime)\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "TimeStamp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "dateAndTimeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dateAndTimeString_1(_DateAndTime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDateAndTime(self).dateAndTimeString\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "isEqualBy",
  ["self", "aTimeStamp", "aBlock/2"],
  sl.annotateFunction(function (_self, _aTimeStamp, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aTimeStamp, _aBlock_2",
    ); /* Statements */
    return _ampersand_2(
      _isTimeStamp_1(_aTimeStamp),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_absoluteTime_1(_self), _absoluteTime_1(_aTimeStamp));
      }, []),
    );
  }, ["self", "aTimeStamp", "aBlock/2"]),
  "{ :self :aTimeStamp :aBlock/2 |\n\t\taTimeStamp.isTimeStamp & {\n\t\t\taBlock(self.absoluteTime, aTimeStamp.absoluteTime)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "isLess",
  ["self", "aTimeStamp"],
  sl.annotateFunction(function (_self, _aTimeStamp) {
    /* Statements */
    return _isLessOn_3(_self, _aTimeStamp, _absoluteTime_1);
  }, ["self", "aTimeStamp"]),
  "{ :self :aTimeStamp |\n\t\tisLessOn(self, aTimeStamp, absoluteTime/1)\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "lessThanSign",
  ["self", "aTimeStamp"],
  sl.annotateFunction(function (_self, _aTimeStamp) {
    /* Statements */
    return _isLessOn_3(_self, _aTimeStamp, _absoluteTime_1);
  }, ["self", "aTimeStamp"]),
  "{ :self :aTimeStamp |\n\t\tisLessOn(self, aTimeStamp, absoluteTime/1)\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "plus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _TimeStamp_1(
      _plusSign_2(_absoluteTime_1(_self), _inSeconds_1(_operand)),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tTimeStamp(self.absoluteTime + operand.inSeconds)\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "plusSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _TimeStamp_1(
      _plusSign_2(_absoluteTime_1(_self), _inSeconds_1(_operand)),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tTimeStamp(self.absoluteTime + operand.inSeconds)\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "round",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    _absoluteTimeMutateInPlace_2(
      _self,
      _round_2(_absoluteTime_1(_self), _inSeconds_1(_operand)),
    );
    return _self;
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.absoluteTime := self.absoluteTime.round(operand.inSeconds);\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "subtract",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _TimeStamp_1(
      _hyphenMinus_2(_absoluteTime_1(_self), _inSeconds_1(_operand)),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tTimeStamp(self.absoluteTime - operand.inSeconds)\n\t}",
);

sl.addMethodToExistingType(
  "TimeStamp",
  "TimeStamp",
  "hyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _TimeStamp_1(
      _hyphenMinus_2(_absoluteTime_1(_self), _inSeconds_1(_operand)),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tTimeStamp(self.absoluteTime - operand.inSeconds)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "TimeStamp",
  "now",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _TimeStamp_1(_absoluteTime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tTimeStamp(self.absoluteTime)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TimeStamp",
  "TimeStamp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newTimeStamp_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewTimeStamp().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TimeStamp",
  "TimeStamp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _TimeStamp_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tTimeStamp(Float(self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TimeStamp",
  "TimeStamp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _TimeStamp_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(TimeStamp/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TimeStamp",
  "absoluteTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _absoluteTime_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(absoluteTime/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "TimeStamp",
  "parseTimeStamp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _TimeStamp_1(_parseDateAndTime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.parseDateAndTime.TimeStamp\n\t}",
);
