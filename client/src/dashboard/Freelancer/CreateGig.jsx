import GigForm from '../../components/forms/GigForm';
import { useNavigate } from 'react-router-dom';

const CreateGigPage = () => {
  const navigate = useNavigate();
  return (
    <div className="form-wrapper">
      <GigForm onSuccess={() => navigate('/freelancer/my-gigs')} />
    </div>
  );
};

export default CreateGigPage;
