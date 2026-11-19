sl.extendTypeOrTraitWithMethod(
  "Block",
  "Scheduling",
  "scheduleAfter",
  ["self/0", "delay"],
  sl.annotateFunction(function (_self_0, _delay) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _delay",
    ); /* Primitive */
    const floatDelay = sl.toFloat(_delay);
    if (sl.isFloat(floatDelay)) {
      return setTimeout(_self_0, floatDelay * 1000);
    }
    /* Statements */
    return _error_2(_self_0, "Block>>scheduleAfter: not a number");
  }, ["self/0", "delay"]),
  "{ :self/0 :delay |\n\t\t<primitive:\n\t\tconst floatDelay = sl.toFloat(_delay);\n\t\tif(sl.isFloat(floatDelay)) {\n\t\t\treturn setTimeout(_self_0, floatDelay * 1000);\n\t\t}\n\t\t>\n\t\tself/0.error('Block>>scheduleAfter: not a number')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Scheduling",
  "scheduleAfterWith",
  ["self/1", "delay", "anObject"],
  sl.annotateFunction(function (_self_1, _delay, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _delay, _anObject",
    ); /* Primitive */
    if (sl.isFloat(_delay)) {
      return setTimeout(_self_1, _delay * 1000, _anObject);
    }
    /* Statements */
    return _error_2(_self_1, "Block>>scheduleAfterWith: not a number");
  }, ["self/1", "delay", "anObject"]),
  "{ :self/1 :delay :anObject |\n\t\t<primitive:\n\t\tif(sl.isFloat(_delay)) {\n\t\t\treturn setTimeout(_self_1, _delay * 1000, _anObject);\n\t\t}\n\t\t>\n\t\tself/1.error('Block>>scheduleAfterWith: not a number')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Scheduling",
  "scheduleAt",
  ["self", "time"],
  sl.annotateFunction(function (_self, _time) {
    /* Statements */
    let _t0 = _absoluteTime_1(_system);
    return _scheduleAfter_2(_self, _hyphenMinus_2(_time, _t0));
  }, ["self", "time"]),
  "{ :self :time |\n\t\tlet t0 = system.absoluteTime;\n\t\tself.scheduleAfter(time - t0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Scheduling",
  "scheduleAtWith",
  ["self", "time", "anObject"],
  sl.annotateFunction(function (_self, _time, _anObject) {
    /* Statements */
    let _t0 = _absoluteTime_1(_system);
    return _scheduleAfterWith_3(_self, _hyphenMinus_2(_time, _t0), _anObject);
  }, ["self", "time", "anObject"]),
  "{ :self :time :anObject |\n\t\tlet t0 = system.absoluteTime;\n\t\tself.scheduleAfterWith(time - t0, anObject)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Scheduling",
  "scheduleEvery",
  ["self/0", "delay"],
  sl.annotateFunction(function (_self_0, _delay) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _delay",
    ); /* Primitive */
    if (sl.isFloat(_delay)) {
      return setInterval(_self_0, _delay * 1000);
    }
    /* Statements */
    return _error_2(_self_0, "Block>>scheduleEvery: not a number");
  }, ["self/0", "delay"]),
  "{ :self/0 :delay |\n\t\t<primitive:\n\t\tif(sl.isFloat(_delay)) {\n\t\t\treturn setInterval(_self_0, _delay * 1000);\n\t\t}\n\t\t>\n\t\tself/0.error('Block>>scheduleEvery: not a number')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Scheduling",
  "cancel",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    clearTimeout(_self);
    /* Statements */
    return null;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tclearTimeout(_self);\n\t\t>\n\t\tnil\n\t}",
);

sl.addType(
  true,
  "Timeout",
  "Scheduling",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Timeout",
);

sl.addMethodToExistingType(
  "Timeout",
  "Scheduling",
  "cancel",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    clearTimeout(_self);
    /* Statements */
    return null;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tclearTimeout(_self);\n\t\t>\n\t\tnil\n\t}",
);
