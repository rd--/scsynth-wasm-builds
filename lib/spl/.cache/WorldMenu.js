/*  Requires: Menu SmallKansas  */

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "WorldMenu",
  "WorldMenu",
  ["self", "isTransient", "event"],
  sl.annotateFunction(function (_self, _isTransient, _event) {
    /* Statements */
    return _menu_5(
      _self,
      "World Menu",
      _worldMenuEntries_1(_self),
      _isTransient,
      _event,
    );
  }, ["self", "isTransient", "event"]),
  "{ :self :isTransient :event |\n\t\tself.menu('World Menu', self.worldMenuEntries, isTransient, event)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "WorldMenu",
  "worldMenuEntries",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _static = [
      _MenuItem_3(
        "Font Menu",
        null,
        sl.annotateFunction(function (_event) {
          /* Statements */
          return _fontMenuOn_4(_self, _self, false, _event);
        }, ["event"]),
      ),
      _MenuItem_3(
        "Font Size Menu",
        null,
        sl.annotateFunction(function (_event) {
          /* Statements */
          return _fontSizeMenuOn_4(_self, _self, false, _event);
        }, ["event"]),
      ),
    ];
    let _dynamic = _collect_2(
      _smallKansans_1(_system),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _MenuItem_3(
          _pascalCaseToWords_1(_name_1(_each)),
          null,
          sl.annotateFunction(function (_event) {
            /* Statements */
            return _openIn_3(_instanceOf_1(_each), _self, _event);
          }, ["event"]),
        );
      }, ["each"]),
    );
    return _sort_1(_plusSignPlusSign_2(_static, _dynamic));
  }, ["self"]),
  "{ :self |\n\t\tlet static = [\n\t\t\tMenuItem('Font Menu', nil) { :event |\n\t\t\t\tself.fontMenuOn(self, false, event)\n\t\t\t},\n\t\t\tMenuItem('Font Size Menu', nil) { :event |\n\t\t\t\tself.fontSizeMenuOn(self, false, event)\n\t\t\t}\n\t\t];\n\t\tlet dynamic = system.smallKansans.collect { :each |\n\t\t\tMenuItem(each.name.pascalCaseToWords, nil) { :event |\n\t\t\t\teach.instanceOf.openIn(self, event)\n\t\t\t}\n\t\t};\n\t\t(static ++ dynamic).sort\n\t}",
);
