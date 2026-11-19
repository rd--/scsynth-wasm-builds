/*  Requires: DocumentationTest HelpFile SmallKansas SmallProgram TextEditor  */

sl.addType(
  false,
  "HelpFileViewer",
  "HelpFileViewer",
  ["@Object", "@UserEventTarget", "@View"],
  ["smallKansas", "outerElement", "eventListeners"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "HelpFileViewer",
);

sl.copyTraitMethodsToType(
  "@UserEventTarget",
  "HelpFileViewer",
);

sl.copyTraitMethodsToType(
  "@View",
  "HelpFileViewer",
);

sl.addMethodToExistingType(
  "HelpFileViewer",
  "HelpFileViewer",
  "initializeInPlace",
  ["self", "smallKansas"],
  sl.annotateFunction(function (_self, _smallKansas) {
    /* Statements */
    _smallKansasMutateInPlace_2(_self, _smallKansas);
    _outerElementMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "helpFileViewerPane"]])),
    );
    _eventListenersMutateInPlace_2(_self, _Record_0());
    return _self;
  }, ["self", "smallKansas"]),
  "{ :self :smallKansas |\n\t\tself.smallKansas := smallKansas;\n\t\tself.outerElement := 'div'.createElement(\n\t\t\t(\n\t\t\t\tclass: 'helpFileViewerPane'\n\t\t\t)\n\t\t);\n\t\tself.eventListeners := Record();\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "HelpFileViewer",
  "HelpFileViewer",
  "showHelpFile",
  ["self", "helpFile"],
  sl.annotateFunction(function (_self, _helpFile) {
    /* Statements */
    let _lines = _lines_1(_helpFile);
    let _codeRanges = _fencedCodeBlockLineRanges_1(_helpFile);
    let _nonCodeRanges = _deriveRangeList_1(
      _differenceAll_2(_to_2(1n, _size_1(_lines)), _codeRanges),
    );
    let _allRanges = _sortByInPlace_2(
      _plusSignPlusSign_2(_codeRanges, _nonCodeRanges),
      sl.annotateFunction(function (_p, _q) {
        /* Statements */
        return _lessThanSign_2(_start_1(_p), _start_1(_q));
      }, ["p", "q"]),
    );
    let _fragments = _collect_2(
      _allRanges,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atAll_2(_lines, _each);
      }, ["each"]),
    );
    let _place_1 = sl.annotateFunction(function (_item) {
      /* Statements */
      let _helpItem = _createElement_2(
        "div",
        _Record_1([["class", "helpViewerItem"]]),
      );
      _appendChild_2(_helpItem, _outerElement_1(_item));
      return _appendChild_2(_outerElement_1(_self), _helpItem);
    }, ["item"]);
    sl.splArityCheck(_place_1, 1, "Initializer: _place_1");
    _removeAllChildrenInPlace_1(_outerElement_1(_self));
    return _do_2(
      _fragments,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _isCodeFence_1(_first_1(_each)),
          sl.annotateFunction(function () {
            /* Statements */
            return _do_2(
              _splitOn_2(_allButFirstAndLast_1(_each), [""]),
              sl.annotateFunction(function (_codeBlock) {
                /* Statements */
                return _if_3(
                  _beginsWith_2(_first_1(_codeBlock), ">>> "),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _place_1(
                      _asSmallProgram_2(
                        _parseDocumentationTest_1(_codeBlock),
                        _smallKansas_1(_self),
                      ),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _place_1(
                      _SmallProgram_4(
                        _smallKansas_1(_self),
                        "",
                        _unlines_1(_codeBlock),
                        "",
                      ),
                    );
                  }, []),
                );
              }, ["codeBlock"]),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _place_1(
              _TextEditor_4(
                _smallKansas_1(_self),
                "Help File Fragment",
                "text/markdown",
                _unlines_1(_each),
              ),
            );
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "helpFile"]),
  "{ :self :helpFile |\n\t\tlet lines = helpFile.lines;\n\t\tlet codeRanges = helpFile.fencedCodeBlockLineRanges;\n\t\tlet nonCodeRanges = 1.to(lines.size).differenceAll(codeRanges).deriveRangeList;\n\t\tlet allRanges = (codeRanges ++ nonCodeRanges).sortBy! { :p :q |\n\t\t\tp.start < q.start\n\t\t};\n\t\tlet fragments = allRanges.collect { :each |\n\t\t\tlines.atAll(each)\n\t\t};\n\t\tlet place = { :item |\n\t\t\tlet helpItem = 'div'.createElement(\n\t\t\t\t(\n\t\t\t\t\tclass: 'helpViewerItem'\n\t\t\t\t)\n\t\t\t);\n\t\t\thelpItem.appendChild(item.outerElement);\n\t\t\tself.outerElement.appendChild(helpItem)\n\t\t};\n\t\tself.outerElement.removeAllChildren!;\n\t\tfragments.do { :each |\n\t\t\teach.first.isCodeFence.if {\n\t\t\t\teach.allButFirstAndLast.splitOn(['']).do { :codeBlock |\n\t\t\t\t\tcodeBlock.first.beginsWith('>>> ').if {\n\t\t\t\t\t\tcodeBlock.parseDocumentationTest.asSmallProgram(self.smallKansas).place\n\t\t\t\t\t} {\n\t\t\t\t\t\tSmallProgram(self.smallKansas, '', codeBlock.unlines, '').place\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tTextEditor(self.smallKansas, 'Help File Fragment', 'text/markdown', each.unlines).place\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "HelpFileViewer",
  "HelpFileViewer",
  "title",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return "Help File Viewer";
  }, ["self"]),
  "{ :self |\n\t\t'Help File Viewer'\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "HelpFileViewer",
  "helpFileViewer",
  ["self", "event"],
  sl.annotateFunction(function (_self, _event) {
    /* Statements */
    return _detectIfNone_3(
      _frameSet_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_title_1(_each), "Help File Viewer");
      }, ["each"]),
      sl.annotateFunction(function () {
        /* Statements */
        let _viewer = _initializeInPlace_2(_newHelpFileViewer_0(), _self);
        return _addFrame_3(_self, _viewer, _event);
      }, []),
    );
  }, ["self", "event"]),
  "{ :self :event |\n\t\tself.frameSet.detectIfNone { :each |\n\t\t\teach.title = 'Help File Viewer'\n\t\t} {\n\t\t\tlet viewer = newHelpFileViewer().initialize!(self);\n\t\t\tself.addFrame(viewer, event)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "HelpFileViewer",
  "helpFor",
  ["self", "topic", "event"],
  sl.annotateFunction(function (_self, _topic, _event) {
    /* Statements */
    return _then_2(
      _requestLibraryItem_2(_system, "HelpIndex"),
      sl.annotateFunction(function (_helpIndex) {
        /* Statements */
        return _then_2(
          _fetchFor_2(_helpIndex, _topic),
          sl.annotateFunction(function (_aString) {
            /* Statements */
            return _ifNotNil_2(
              _aString,
              sl.annotateFunction(function () {
                /* Statements */
                let _subject = _subject_1(_helpFileViewer_2(_self, _event));
                let _helpFile = _HelpFile_2(_topic, _aString);
                return _showHelpFile_2(_subject, _helpFile);
              }, []),
            );
          }, ["aString"]),
        );
      }, ["helpIndex"]),
    );
  }, ["self", "topic", "event"]),
  "{ :self :topic :event |\n\t\tsystem.requestLibraryItem(\n\t\t\t'HelpIndex'\n\t\t).then { :helpIndex |\n\t\t\thelpIndex.fetchFor(topic).then { :aString |\n\t\t\t\taString.ifNotNil {\n\t\t\t\t\tlet subject = self.helpFileViewer(event).subject;\n\t\t\t\t\tlet helpFile = HelpFile(topic, aString);\n\t\t\t\t\tsubject.showHelpFile(helpFile)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);
