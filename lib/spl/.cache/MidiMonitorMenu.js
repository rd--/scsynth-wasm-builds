_declareMethodList_3(["MIDIAccess"], "MidiMonitorMenu", [[
  ["midiPortListEntries"],
  ["self", "onSelect/2"],
  "eyA6c2VsZiA6b25TZWxlY3QvMiB8CgkJKHNlbGYuaW5wdXRzLnBvcnRzICsrIHNlbGYub3V0cHV0cy5wb3J0cykuY29sbGVjdCB7IDplYWNoIHwKCQkJTWVudUl0ZW0oZWFjaC50eXBlICsrICcvJyArKyBlYWNoLm5hbWUsIG5pbCkgeyA6ZXZlbnQgfAoJCQkJb25TZWxlY3QoZWFjaCwgZXZlbnQpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _onSelect_2) {
    sl.splArityCheck(
      _onSelect_2,
      2,
      "Function definition: _self, _onSelect_2",
    ); /* Statements */
    return _collect_2(
      _plusSignPlusSign_2(
        _ports_1(_inputs_1(_self)),
        _ports_1(_outputs_1(_self)),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _MenuItem_3(
          _plusSignPlusSign_2(
            _plusSignPlusSign_2(_type_1(_each), "/"),
            _name_1(_each),
          ),
          null,
          sl.annotateFunction(function (_event) {
            /* Statements */
            return _onSelect_2(_each, _event);
          }, ["event"]),
        );
      }, ["each"]),
    );
  }, ["self", "onSelect/2"]),
]]);
_declareMethodList_3(["SmallKansas"], "MidiMonitorMenu", [[
  ["midiMonitorOn"],
  ["self", "midiPort", "event"],
  "eyA6c2VsZiA6bWlkaVBvcnQgOmV2ZW50IHwKCQlsZXQgdGV4dEVkaXRvciA9IHNlbGYuVGV4dEVkaXRvcigKCQkJJ01pZGkgTW9uaXRvciBPbiAnICsrIG1pZGlQb3J0Lm5hbWUsCgkJCSd0ZXh0L3BsYWluJywKCQkJJycKCQkpOwoJCWxldCBtZXNzYWdlcyA9IFtdOwoJCWxldCBvbk1pZGlNZXNzYWdlID0geyA6bWlkaU1lc3NhZ2VFdmVudCB8CgkJCWxldCBieXRlTGlzdCA9IG1pZGlNZXNzYWdlRXZlbnQuZGF0YTsKCQkJbWVzc2FnZXMuYWRkIShtaWRpTWVzc2FnZUV2ZW50KTsKCQkJLyogVGVtcG9yYXJ5OiB3cml0ZSBjYyBkYXRhIHRvIFNjIGtub3duIGJ1c2VzICovCgkJCShieXRlTGlzdC5zaXplID0gMyAmIHsKCQkJCWJ5dGVMaXN0WzFdID0gMTc2CgkJCX0pLmlmVHJ1ZSB7CgkJCQlzeXN0ZW0uc2NTeW50aC5zZXRDb250cm9sKDExMDAwICsgYnl0ZUxpc3RbMl0sIGJ5dGVMaXN0WzNdIC8gMTI3KQoJCQl9OwoJCQl0ZXh0RWRpdG9yLnNldEVkaXRvclRleHQobWVzc2FnZXMubGFzdCgyNS5taW4obWVzc2FnZXMuc2l6ZSkpLmNvbGxlY3QgeyA6bWlkaSB8CgkJCQltaWRpLmRhdGEucHJpbnRTdHJpbmcKCQkJfS51bmxpbmVzKQoJCX07CgkJbGV0IGZyYW1lID0gc2VsZi5hZGRGcmFtZSh0ZXh0RWRpdG9yLCBldmVudCk7CgkJdGV4dEVkaXRvci5lZGl0YWJsZSA6PSBmYWxzZTsKCQltaWRpUG9ydC5hZGRFdmVudExpc3RlbmVyKCdtaWRpbWVzc2FnZScsIG9uTWlkaU1lc3NhZ2UvMSk7CgkJZnJhbWUuYWRkRXZlbnRMaXN0ZW5lcignY2xvc2UnKSB7IDp1bnVzZWRFdmVudCB8CgkJCW1pZGlQb3J0LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21pZGltZXNzYWdlJywgb25NaWRpTWVzc2FnZS8xKQoJCX07CgkJZnJhbWUKCX0=",
  sl.annotateFunction(function (_self, _midiPort, _event) {
    /* Statements */
    let _textEditor = _TextEditor_4(
      _self,
      _plusSignPlusSign_2("Midi Monitor On ", _name_1(_midiPort)),
      "text/plain",
      "",
    );
    let _messages = [];
    let _onMidiMessage_1 = sl.annotateFunction(function (_midiMessageEvent) {
      /* Statements */
      let _byteList = _data_1(_midiMessageEvent);
      _addInPlace_2(_messages, _midiMessageEvent);
      _ifTrue_2(
        _ampersand_2(
          _equalsSign_2(_size_1(_byteList), 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_at_2(_byteList, 1n), 176n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _setControl_3(
            _scSynth_1(_system),
            _plusSign_2(11000n, _at_2(_byteList, 2n)),
            _solidus_2(_at_2(_byteList, 3n), 127n),
          );
        }, []),
      );
      return _setEditorText_2(
        _textEditor,
        _unlines_1(
          _collect_2(
            _last_2(_messages, _min_2(25n, _size_1(_messages))),
            sl.annotateFunction(function (_midi) {
              /* Statements */
              return _printString_1(_data_1(_midi));
            }, ["midi"]),
          ),
        ),
      );
    }, ["midiMessageEvent"]);
    sl.splArityCheck(_onMidiMessage_1, 1, "Initializer: _onMidiMessage_1");
    let _frame = _addFrame_3(_self, _textEditor, _event);
    _editableMutateInPlace_2(_textEditor, false);
    _addEventListener_3(_midiPort, "midimessage", _onMidiMessage_1);
    _addEventListener_3(
      _frame,
      "close",
      sl.annotateFunction(function (_unusedEvent) {
        /* Statements */
        return _removeEventListener_3(
          _midiPort,
          "midimessage",
          _onMidiMessage_1,
        );
      }, ["unusedEvent"]),
    );
    return _frame;
  }, ["self", "midiPort", "event"]),
]]);
_declareType_6(
  "MidiMonitorMenu",
  false,
  "MidiMonitorMenu",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["MidiMonitorMenu"], "MidiMonitorMenu", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5taWRpQWNjZXNzLnRoZW4geyA6bWlkaUFjY2VzcyB8CgkJCWxldCBvblNlbGVjdCA9IHsgOm1pZGlQb3J0IDpldmVudCB8CgkJCQlzbWFsbEthbnNhcy5taWRpTW9uaXRvck9uKG1pZGlQb3J0LCBldmVudCkKCQkJfTsKCQkJbGV0IG1lbnUgPSBNZW51KAoJCQkJJ01pZGkgTW9uaXRvciBNZW51JywKCQkJCW1pZGlBY2Nlc3MubWlkaVBvcnRMaXN0RW50cmllcyhvblNlbGVjdC8yKQoJCQkpOwoJCQltZW51LmlzVHJhbnNpZW50IDo9IHRydWU7CgkJCXNtYWxsS2Fuc2FzLmFkZEZyYW1lV2l0aEFuaW1hdG9yKG1lbnUsIGV2ZW50LCAxKSB7CgkJCQltZW51LnNldEVudHJpZXMobWlkaUFjY2Vzcy5taWRpUG9ydExpc3RFbnRyaWVzKG9uU2VsZWN0LzIpKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _midiAccess_1(_smallKansas),
      sl.annotateFunction(function (_midiAccess) {
        /* Statements */
        let _onSelect_2 = sl.annotateFunction(function (_midiPort, _event) {
          /* Statements */
          return _midiMonitorOn_3(_smallKansas, _midiPort, _event);
        }, ["midiPort", "event"]);
        sl.splArityCheck(_onSelect_2, 2, "Initializer: _onSelect_2");
        let _menu = _Menu_2(
          "Midi Monitor Menu",
          _midiPortListEntries_2(_midiAccess, _onSelect_2),
        );
        _isTransientMutateInPlace_2(_menu, true);
        return _addFrameWithAnimator_5(
          _smallKansas,
          _menu,
          _event,
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _setEntries_2(
              _menu,
              _midiPortListEntries_2(_midiAccess, _onSelect_2),
            );
          }, []),
        );
      }, ["midiAccess"]),
    );
  }, ["self", "smallKansas", "event"]),
]]);
