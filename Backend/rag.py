import faiss, pickle
from sentence_transformers import SentenceTransformer
from pypdf import PdfReader

# Load model
model = SentenceTransformer("all-MiniLM-L6-v2")

def load_pdf(path):
    reader = PdfReader(path)
    texts = [page.extract_text() for page in reader.pages]
    return texts

def build_vector_store(pdf_path, index_path="vector.index", store_path="texts.pkl"):
    texts = load_pdf(pdf_path)
    embeddings = model.encode(texts)

    dim = embeddings.shape[1]
    index = faiss.IndexFlatL2(dim)
    index.add(embeddings)

    # save FAISS
    faiss.write_index(index, index_path)
    with open(store_path, "wb") as f:
        pickle.dump(texts, f)

    return True

def search_answer(question, index_path="vector.index", store_path="texts.pkl", k=1):
    index = faiss.read_index(index_path)
    with open(store_path, "rb") as f:
        texts = pickle.load(f)

    q_emb = model.encode([question])
    D, I = index.search(q_emb, k)
    context = texts[I[0][0]]

    return context
