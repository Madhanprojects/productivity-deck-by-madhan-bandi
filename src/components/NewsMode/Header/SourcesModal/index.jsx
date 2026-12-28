import { useEffect, useState } from "react";

import { Modal } from "neetoui";

import ModalBody from "./Body";
import ModalFooter from "./Footer";
import ModalHeader from "./Header";

import { useNewsSources } from "../../../../hooks/reactQuery/useNews";

const SourcesModal = ({ isOpen, onClose, sources, onSave }) => {
  const [selectedSources, setSelectedSources] = useState(sources);
  const [sourceSearch, setSourceSearch] = useState("");

  const {
    data: availableSources = [],
    isLoading,
    error,
  } = useNewsSources(isOpen);

  useEffect(() => {
    if (isOpen) {
      setSelectedSources(sources);
      setSourceSearch("");
    }
  }, [isOpen, sources]);

  const filteredSources = availableSources.filter(
    source =>
      source.name.toLowerCase().includes(sourceSearch.toLowerCase()) &&
      !selectedSources.some(item => item.id === source.id)
  );

  const handleSourceSelect = source => {
    setSelectedSources(current => [
      ...current,
      { id: source.id, name: source.name },
    ]);

    setSourceSearch("");
  };

  const handleSourceRemove = sourceId => {
    setSelectedSources(current =>
      current.filter(source => source.id !== sourceId)
    );
  };

  const handleSave = () => {
    onSave(selectedSources);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} size="medium" onClose={onClose}>
      <ModalHeader />
      <Modal.Body>
        <ModalBody
          error={error}
          filteredSources={filteredSources}
          isLoading={isLoading}
          selectedSources={selectedSources}
          setSourceSearch={setSourceSearch}
          sourceSearch={sourceSearch}
          onSourceRemove={handleSourceRemove}
          onSourceSelect={handleSourceSelect}
        />
      </Modal.Body>
      <ModalFooter
        isSaveDisabled={!selectedSources.length}
        onClose={onClose}
        onSave={handleSave}
      />
    </Modal>
  );
};

export default SourcesModal;
