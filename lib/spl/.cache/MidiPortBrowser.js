/*  Requires: ColumnBrowser Midi SmallKansas  */

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "MidiPortBrowser",
  "MidiPortBrowser",
  ["self", "midiAccess"],
  sl.annotateFunction(function (_self, _midiAccess) {
    /* Statements */
    return _ColumnBrowser_9(
      _self,
      "Midi Port Browser",
      "text/plain",
      false,
      false,
      [1n, 1n, 3n],
      null,
      null,
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return ["input", "output"];
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _copyWithoutIdenticalElements_1(
                _collect_2(
                  _ports_2(_midiAccess, _at_2(_path, 1n)),
                  _manufacturer_1,
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              return _collect_2(
                _select_2(
                  _ports_2(_midiAccess, _at_2(_path, 1n)),
                  sl.annotateFunction(function (_port) {
                    /* Statements */
                    return _equalsSign_2(
                      _manufacturer_1(_port),
                      _at_2(_path, 2n),
                    );
                  }, ["port"]),
                ),
                _name_1,
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              return _printString_1(
                _portByName_4(
                  _midiAccess,
                  _at_2(_path, 1n),
                  _at_2(_path, 2n),
                  _at_2(_path, 3n),
                ),
              );
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self", "midiAccess"]),
  "{ :self :midiAccess |\n\t\tself.ColumnBrowser('Midi Port Browser', 'text/plain', false, false, [1, 1, 3], nil, nil) { :browser :path |\n\t\t\tpath.size.caseOf([\n\t\t\t\t0 -> {\n\t\t\t\t\t['input', 'output']\n\t\t\t\t},\n\t\t\t\t1 -> {\n\t\t\t\t\tmidiAccess.ports(path[1]).collect(manufacturer/1).copyWithoutIdenticalElements\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\tmidiAccess.ports(path[1]).select { :port |\n\t\t\t\t\t\tport.manufacturer = path[2]\n\t\t\t\t\t}.collect(name/1)\n\t\t\t\t},\n\t\t\t\t3 -> {\n\t\t\t\t\tmidiAccess.portByName(path[1], path[2], path[3]).printString\n\t\t\t\t}\n\t\t\t])\n\t\t}\n\t}",
);

sl.addType(
  false,
  "MidiPortBrowser",
  "MidiPortBrowser",
  ["@Object", "@SmallKansan"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "MidiPortBrowser",
);

sl.copyTraitMethodsToType(
  "@SmallKansan",
  "MidiPortBrowser",
);

sl.addMethodToExistingType(
  "MidiPortBrowser",
  "MidiPortBrowser",
  "openIn",
  ["self", "smallKansas", "event"],
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _midiAccess_1(_smallKansas),
      sl.annotateFunction(function (_midiAccess) {
        /* Statements */
        return _addFrame_3(
          _smallKansas,
          _MidiPortBrowser_2(_smallKansas, _midiAccess),
          _event,
        );
      }, ["midiAccess"]),
    );
  }, ["self", "smallKansas", "event"]),
  "{ :self :smallKansas :event |\n\t\tsmallKansas.midiAccess.then { :midiAccess |\n\t\t\tsmallKansas.addFrame(smallKansas.MidiPortBrowser(midiAccess), event)\n\t\t}\n\t}",
);
